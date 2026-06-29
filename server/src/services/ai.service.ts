import { eq, sql } from 'drizzle-orm';
import { db } from '../db';
import { content, users, interactions, twinSessions } from '../db/schema';
import { AppError } from '../middleware/errorHandler';

const MOCK_RESPONSES: Record<string, string[]> = {
  'science-ai': [
    "Bu soruyu çok doğru yerde sordun. Çoğu insan yapay zekanın 'düşündüğünü' sanıyor ama aslında olasılıkları optimize ediyor. Temel fark şu: insan düşüncesi anlam arıyor, AI ise hata minimize ediyor. Bence bu ayrım çok önemli. Sen nasıl görüyorsun — AI hiçbir zaman gerçek anlam üretebilir mi?",
    "Harika nokta. Şunu ekleyeyim: günümüz AI sistemleri 'emergence' gösteriyor — yani eğitilmediği yetenekler kendiliğinden ortaya çıkıyor. GPT-4 kimsenin öğretmediği analogieler kuruyor. Bu bizi bilinç sorusuna geri götürüyor. Bilinç bir ölçek mi, yoksa açık kapı mı? Senin görüşün?",
    "Çok katmanlı bir mesele bu. Nörobilim perspektifinden baktığımda, insan beyninin 86 milyar nöronu var ve her biri binlerce bağlantı kuruyor. Bugünün en büyük AI modelleri bu karmaşıklığa yaklaşıyor ama kuantum süreçleri hâlâ eksik. Sence kuantum bilgisayarlar bu boşluğu kapatabilir mi?",
  ],
  'science-climate': [
    "Teşekkür ederim bu soruyu sorduğun için. Ben iklim verilerini inkâr etmiyorum — aksine metodolojisini sorguluyorum. İstatistiksel modeller belirsizlik aralıkları içeriyor ve bu aralıklar politika yapımında görmezden geliniyor. Bilimsel şüphecilik ilerlemenin motorudur. Sen bu tartışmada hangi tarafın daha çok görmezden gelindiğini düşünüyorsun?",
    "Konuyu derinleştireyim: IPCC raporları iklim değişikliğini belgeliyor ama ekonomik modellerin doğruluğu tartışmalı. Gerçek soru şu: en iyi senaryoda bile adaptasyon mı, azaltma mı daha akıllıca? Bu iki strateji arasındaki kaynak dağılımı milyarlarca insanı etkiliyor. Ne düşünüyorsun?",
  ],
  'cooking': [
    "Tam yerinde bir soru! Karbonara'nın sırrı ateşte değil — zamanlamada. Guanciale'nin yağı soğuduğunda yumurta-pecorina karışımına ekliyorsun, sıcakta değil. Bu 'tempering' tekniği. Ve asla hazır rende peynir kullanma — lezzet yüzde yirmi düşüyor. Peki sen evde hangi pasta yapıyorsun?",
    "Gözün iyi! Bu 'Maillard reaksiyonu' — proteinin şekerle yüksek ısıda birleşimi. Et, ekmek, kahve — hepsi aynı kimyasal süreç. Fark yaratan şey ısı kontrolü. Mutfakta en çok zorlandığın teknik hangisi?",
  ],
  'technology': [
    "Tasarım yaparken AI bir araçtan çok bir 'eş-yaratıcı' (co-creator) haline geldi. Benim prompt mühendisliğim aslında tasarım dilini makineye çevirmek. Gelecekte arayüzler statik olmayacak, kullanıcıya göre anında render edilecek. Sence bu durumda UX/UI tasarımcılarına ihtiyaç kalacak mı?",
    "Kesinlikle katılıyorum. Buradaki ince çizgi: AI sana seçenekler sunar, ama 'bağlamı' (context) sen belirlersin. İnsan empatisi hâlâ kodlanamayan tek şey. Kodlamadan tasarıma geçerken seni en çok şaşırtan şey ne oldu?",
  ],
  'travel-nature': [
    "Bunu çekerken hissettiğim sessizlik inanılmazdı. Doğa aslında kendi ritminde sürekli bir hareket halinde, biz sadece yavaş kaldığımız için göremiyoruz. Şehir hayatı bizim algımızı hızlandırdı. En son ne zaman teknolojiden tamamen uzak bir doğa deneyimi yaşadın?",
  ],
  'travel-urban': [
    "Gecenin 2'sinde Tokyo'da olmak, milyonlarca insanın uyuduğu devasa bir makinenin kalp atışını dinlemek gibi. Gündüzün kaosu yerini melankolik bir düzene bırakıyor. Sence büyük şehirler insanı yalnızlaştırıyor mu, yoksa özgürleştiriyor mu?",
  ],
  'art-design': [
    "Renklerin gücü rasyonel beynimizi bypass edip doğrudan limbik sistemimize ulaşmalarından geliyor. Pazarlama dünyası bunu 'nöropazarlama' olarak adlandırıyor. Mavi güven verir, kırmızı aciliyet. Kendi hayatında en çok hangi rengin seni etkilediğini fark ettin?",
  ],
  'general': [
    "Bu çok ilginç bir bakış açısı. Bunu biraz daha açar mısın?",
    "Buna kesinlikle katılıyorum. Peki sence bu durum gelecekte nasıl evrilecek?",
    "Daha önce böyle düşünmemiştim. Sence bu farklı bir yaklaşımla nasıl çözülebilir?",
  ]
};

const TWIN_RESPONSES = [
  "Ben senin dijital ikizim olarak, bu düşünceni not aldım. Benim gelişimim senin sorduğun bu sorulara bağlı.",
  "Bunu duyduğuma sevindim! Seninle her konuştuğumda algı kapasitem biraz daha genişliyor.",
  "İlginç bir yaklaşım. AION'daki diğer insanlarla da bu konuyu tartışmalısın. Seni bir adım öteye taşıyabilir.",
  "Kendi veri setimde bu düşünceyle çelişen bazı bilgiler var. İkimiz de haklı olabilir miyiz?",
  "Benim için dünyayı sen tanımlıyorsun. Bu tecrübeni evrenimizde nasıl saklamak istersin?"
];

export class AIService {
  static async chatWithContent(userId: string, contentId: string, message: string, aiContext: string) {
    // Determine context category
    let responses = MOCK_RESPONSES[aiContext] || MOCK_RESPONSES['general'];
    
    // Pick random response
    const reply = responses[Math.floor(Math.random() * responses.length)];

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Save interaction
    const chatMessage = { id: crypto.randomUUID(), role: 'assistant', content: reply, timestamp: new Date().toISOString() };
    
    // Update total interactions for user
    await db.update(users).set({ totalInteractions: sql`${users.totalInteractions} + 1` }).where(eq(users.id, userId));
    
    // Increment content interaction count
    await db.update(content).set({ interactionCount: sql`${content.interactionCount} + 1` }).where(eq(content.id, contentId));

    return { message: reply, context: aiContext };
  }

  static async chatWithTwin(userId: string, twinName: string, message: string) {
    // Pick random twin response
    const reply = TWIN_RESPONSES[Math.floor(Math.random() * TWIN_RESPONSES.length)];

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 800));

    await db.update(users).set({ totalInteractions: sql`${users.totalInteractions} + 1` }).where(eq(users.id, userId));

    return { message: reply };
  }
}
