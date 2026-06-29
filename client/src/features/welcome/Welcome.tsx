import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';
import * as THREE from 'three';

const Welcome: React.FC = () => {
  const { t, i18n } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const opacity1 = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Three.js background animation (Violet Orb)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });
    
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Create particles
    const geometry = new THREE.BufferGeometry();
    const count = 2000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const color1 = new THREE.Color('#9B7FF7');
    const color2 = new THREE.Color('#7B5CF5');

    for (let i = 0; i < count * 3; i += 3) {
      // Sphere distribution
      const r = 10 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i+1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i+2] = r * Math.cos(phi);

      const mixedColor = color1.clone().lerp(color2, Math.random());
      colors[i] = mixedColor.r;
      colors[i+1] = mixedColor.g;
      colors[i+2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    camera.position.z = 15;

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.001;
      
      particles.rotation.y = time * 0.5;
      particles.rotation.z = time * 0.2;
      
      // Pulse effect
      const scale = 1 + Math.sin(time * 5) * 0.05;
      particles.scale.set(scale, scale, scale);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  const toggleLang = () => {
    const newLang = i18n.language === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
    localStorage.setItem('aion_lang', newLang);
  };

  return (
    <div className="relative min-h-screen bg-aion-void text-white overflow-hidden selection:bg-aion-violet/30">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
      
      <nav className="relative z-20 flex justify-between items-center p-6 sm:p-10">
        <div className="text-2xl font-bold tracking-tighter">AION</div>
        <div className="flex items-center gap-6">
          <button onClick={toggleLang} className="text-sm font-medium text-white/70 hover:text-white transition-colors">
            {t('welcome.language')}
          </button>
          <Link to="/login">
            <Button variant="outline" size="sm">{t('welcome.login')}</Button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <motion.div style={{ y: y1, opacity: opacity1 }} className="max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-[1.1]"
          >
            {t('welcome.title')}<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aion-violet to-aion-purple">
              {t('welcome.title2')}
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 text-xl sm:text-2xl text-white/60 max-w-2xl"
          >
            {t('welcome.subtitle')}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-12"
          >
            <Link to="/explore">
              <Button size="lg" className="text-lg px-12 shadow-[0_0_30px_rgba(155,127,247,0.4)]">
                {t('welcome.cta')}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </main>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/30">
        <span className="text-sm tracking-widest mb-2 uppercase">Discover</span>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Welcome;
