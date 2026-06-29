import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import bcrypt from 'bcryptjs';
import { users, content, achievements, } from './schema';
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/aion';
const client = postgres(connectionString, { prepare: false });
const db = drizzle(client);
async function seed() {
    console.log('Seeding database...');
    const passwordHashAdmin = await bcrypt.hash('Admin2026!', 12);
    const passwordHashCreator = await bcrypt.hash('Creator2026!', 12);
    const passwordHashUser = await bcrypt.hash('Test2026!', 12);
    const insertedUsers = await db.insert(users).values([
        { username: 'admin', email: 'admin@aion.app', passwordHash: passwordHashAdmin, role: 'admin', displayName: 'AION Admin', aiTwinName: 'Oracle', onboardingDone: true },
        { username: 'dr_aiko', email: 'aiko@aion.app', passwordHash: passwordHashCreator, role: 'creator', displayName: 'Dr. Aiko Tanaka', bio: 'AI & Nörobilim araştırmacısı. Yapay zekanın sınırlarını zorluyorum.', aiTwinName: 'Synapsis', onboardingDone: true },
        { username: 'chef_marco', email: 'marco@aion.app', passwordHash: passwordHashCreator, role: 'creator', displayName: 'Chef Marco Rossi', bio: 'Milano doğumlu, dünyayı gezen aşçı. Mutfak bir sanattır.', aiTwinName: 'Gusto', onboardingDone: true },
        { username: 'kai_builds', email: 'kai@aion.app', passwordHash: passwordHashCreator, role: 'creator', displayName: 'Kai Designs', bio: 'UI/UX + AI geliştirici. Geleceği bugün inşa ediyorum.', aiTwinName: 'Nexus', onboardingDone: true },
        { username: 'atlas_geo', email: 'atlas@aion.app', passwordHash: passwordHashCreator, role: 'creator', displayName: 'Atlas Collective', bio: 'Dünyanın gizli köşelerini keşfediyoruz.', aiTwinName: 'Compass', onboardingDone: true },
        { username: 'testuser', email: 'test@aion.app', passwordHash: passwordHashUser, role: 'user', displayName: 'Test Kullanıcı', aiTwinName: 'Nova', onboardingDone: true }
    ]).returning();
    const userMap = insertedUsers.reduce((acc, user) => {
        acc[user.username] = user.id;
        return acc;
    }, {});
    await db.insert(content).values([
        {
            title: 'Yapay Zeka Gerçekten Düşünüyor mu? — Bilimin Cevabı',
            description: 'Bilinç, farkındalık ve yapay zeka üzerine en çarpıcı araştırmaları sizin için derledim. Cevap sizi şaşırtacak.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
            category: 'Science', aiContext: 'science-ai', isLiveInteractive: true,
            language: 'tr', creatorId: userMap['dr_aiko'], status: 'approved',
            tags: ['yapay zeka', 'nörobilim', 'bilinç', 'teknoloji'],
            perspectiveVector: { scientific: 5, progressive: 3 }
        },
        {
            title: 'Mükemmel Carbonara — İtalyan Şeflerin Sakladığı Teknik',
            description: 'Roma\'nın en iyi restoranlarında öğrendiğim ve kimsenin söylemediği 3 sır. Bu videodan sonra hiç dışarı yemek yemeyeceksiniz.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80',
            category: 'Food', aiContext: 'cooking', isLiveInteractive: true,
            language: 'tr', creatorId: userMap['chef_marco'], status: 'approved',
            tags: ['yemek', 'pasta', 'italyan', 'tarif'],
            perspectiveVector: { lifestyle: 4, creative: 3 }
        },
        {
            title: 'Bu UI\'yı 8 Dakikada AI ile Tasarladım — Prompt Gösterdim',
            description: 'Gerçek zamanlı AI tasarım süreci. Promptları, sonuçları ve sürpriz hataları gösterdim. Geleceğin tasarımcısı nasıl çalışıyor?',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
            category: 'Tech', aiContext: 'technology', isLiveInteractive: true,
            language: 'tr', creatorId: userMap['kai_builds'], status: 'approved',
            tags: ['ai', 'tasarım', 'ui', 'geliştirici'],
            perspectiveVector: { progressive: 5, scientific: 2 }
        },
        {
            title: 'Saharanın Üzerinde Güneş Doğuyor — 60 Saat 60 Saniyede',
            description: 'Hiçbir filtre yok. Hiçbir düzenleme yok. Sadece doğa ve zaman.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80',
            category: 'Travel', aiContext: 'travel-nature', isLiveInteractive: false,
            language: 'tr', creatorId: userMap['atlas_geo'], status: 'approved',
            tags: ['doğa', 'seyahat', 'sahara', 'timelapse'],
            perspectiveVector: { spiritual: 3, lifestyle: 4 }
        },
        {
            title: 'Renk Psikolojisi: Büyük Markalar Sizi Nasıl Manipüle Ediyor',
            description: 'McDonald\'s neden kırmızı-sarı? Facebook neden mavi? Bu tercihler tesadüf değil — bu bir bilim. Ve bu bilimi öğrendikten sonra reklamlara bakışınız değişecek.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80',
            category: 'Art', aiContext: 'art-design', isLiveInteractive: true,
            language: 'tr', creatorId: userMap['kai_builds'], status: 'approved',
            tags: ['psikoloji', 'tasarım', 'pazarlama', 'renkler'],
            perspectiveVector: { scientific: 4, economic_right: 2 }
        },
        {
            title: 'Küresel Isınmaya Karşı Çıkan Bilim İnsanı — Gerçekten Ne Diyor?',
            description: 'İklim tartışmasının öbür tarafını duydunuz mu? Bu video sizi rahatsız edebilir. Ama düşünmenizi sağlayacak.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&q=80',
            category: 'Science', aiContext: 'science-climate', isLiveInteractive: true,
            language: 'tr', creatorId: userMap['dr_aiko'], status: 'approved',
            tags: ['iklim', 'bilim', 'tartışma', 'perspektif'],
            perspectiveVector: { scientific: 3, conservative: 4 },
        },
        {
            title: 'Tokyo Gece 2:00\'da — Kimse Görmüyor Sizi',
            description: 'Dünyanın en yoğun şehrinin en sessiz anları. Bir saati 3 dakikaya sığdırdık.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
            category: 'Travel', aiContext: 'travel-urban', isLiveInteractive: false,
            language: 'tr', creatorId: userMap['atlas_geo'], status: 'approved',
            tags: ['tokyo', 'japonya', 'gece', 'şehir'],
            perspectiveVector: { lifestyle: 5, spiritual: 2 }
        },
        {
            title: 'How Neural Networks Actually Learn — In 90 Seconds',
            description: 'No math. No jargon. Just the intuition that makes everything click.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80',
            category: 'Science', aiContext: 'science-ai', isLiveInteractive: true,
            language: 'en', creatorId: userMap['dr_aiko'], status: 'approved',
            tags: ['neural networks', 'machine learning', 'ai', 'education'],
            perspectiveVector: { scientific: 5, progressive: 4 }
        },
        {
            title: '[BEKLEMEDE] Test Yüklemesi — Admin Onayı Gerekli',
            creatorId: userMap['testuser'], status: 'pending',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
            thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
            category: 'Tech', aiContext: 'technology',
        }
    ]);
    await db.insert(achievements).values([
        { key: 'first_step', nameTr: 'İlk Adım', nameEn: 'First Step', descriptionTr: 'İlk LIVE etkileşimini tamamladın', descriptionEn: 'Completed your first LIVE interaction', icon: 'zap', condition: { type: 'interactions', threshold: 1 }, points: 10, rarity: 'common' },
        { key: 'curious', nameTr: 'Meraklı Zihin', nameEn: 'Curious Mind', descriptionTr: '10 etkileşim tamamladın', descriptionEn: 'Completed 10 interactions', icon: 'brain', condition: { type: 'interactions', threshold: 10 }, points: 50, rarity: 'common' },
        { key: 'deep_diver', nameTr: 'Derin Dalıcı', nameEn: 'Deep Diver', descriptionTr: '50 LIVE konuşma yaptın', descriptionEn: '50 LIVE conversations done', icon: 'anchor', condition: { type: 'interactions', threshold: 50 }, points: 200, rarity: 'rare' },
        { key: 'perspective', nameTr: 'Perspektif Kırıcı', nameEn: 'Perspective Breaker', descriptionTr: '10 zıt bakış açısı izledin', descriptionEn: 'Watched 10 opposing viewpoints', icon: 'eye', condition: { type: 'perspective', threshold: 10 }, points: 100, rarity: 'rare' },
        { key: 'explorer', nameTr: 'Evren Gezgini', nameEn: 'Universe Explorer', descriptionTr: '5 farklı kategoride içerik izledin', descriptionEn: 'Watched content in 5 categories', icon: 'globe', condition: { type: 'categories', threshold: 5 }, points: 75, rarity: 'common' },
        { key: 'creator', nameTr: 'İçerik Üreticisi', nameEn: 'Content Creator', descriptionTr: 'İlk içeriğini yükledin', descriptionEn: 'Uploaded your first content', icon: 'upload', condition: { type: 'uploads', threshold: 1 }, points: 100, rarity: 'common' },
        { key: 'twin_friend', nameTr: 'Twin Arkadaşı', nameEn: 'Twin Friend', descriptionTr: 'AI Twin ile 20 konuşma yaptın', descriptionEn: 'Had 20 conversations with AI Twin', icon: 'message-circle', condition: { type: 'twin_chats', threshold: 20 }, points: 175, rarity: 'rare' },
        { key: 'social', nameTr: 'Sosyal Yıldız', nameEn: 'Social Star', descriptionTr: '5 bağlantı kurdun', descriptionEn: 'Made 5 connections', icon: 'users', condition: { type: 'connections', threshold: 5 }, points: 150, rarity: 'rare' },
        { key: 'legend', nameTr: 'Efsane', nameEn: 'Legend', descriptionTr: '1000 LIVE etkileşim — gerçek bir AION\'lusun', descriptionEn: '1000 LIVE interactions — a true AION native', icon: 'crown', condition: { type: 'interactions', threshold: 1000 }, points: 1000, rarity: 'legendary' },
    ]);
    console.log('Seed completed successfully!');
    await client.end();
}
seed().catch(console.error);
