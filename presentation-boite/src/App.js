import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const pages = [
  {
    title: "Chapitre 11: La Boîte à Merveilles",
    subtitle: "Analyse Moderne & Visuelle",
    content: "Une exploration des dynamiques sociales et émotionnelles au cœur de la médina.",
    type: "cover"
  },
  {
    title: "1. Sidi Mohammed : L'Observateur",
    subtitle: "Au-delà de l'enfance",
    items: [
      { h: "Regard Silencieux", t: "Il absorbe les tensions des adultes sans intervenir." },
      { h: "Sensibilité", t: "L'ambiance lourde des sanctuaires l'épuise physiquement." },
      { h: "Évasion", t: "Sa Boîte à Merveilles reste son seul refuge contre la réalité." }
    ]
  },
  {
    title: "2. Les Faits Marquants",
    subtitle: "Drames et Révélations",
    items: [
      { h: "Le Sanctuaire", t: "Visite mystique à Sidi Ali Boughaleb." },
      { h: "Le Mea Culpa", t: "Salama regrette d'avoir marié Moulay Larbi." },
      { h: "Le Chaos", t: "Le nouveau foyer de Moulay Larbi est un enfer." },
      { h: "L'Espoir", t: "Lalla Aïcha entrevoit la fin de son calvaire." }
    ]
  },
  {
    title: "3. Thèmes Clés",
    subtitle: "Analyse Profonde",
    items: [
      { h: "Échec de la Polygamie", t: "Critique sociale subtile mais puissante." },
      { h: "Sororité", t: "La force de l'alliance entre femmes face à l'adversité." },
      { h: "Fatalisme", t: "La croyance que le destin (Mektoub) rétablit la justice." }
    ]
  },
  {
    title: "Conclusion",
    content: "Ce chapitre est un tournant décisif : il transforme la douleur en espoir et rétablit l'ordre moral du récit.",
    type: "conclusion"
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrentPage((prev) => (prev + 1) % pages.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length);
  };

  // هاد الجزء هو اللي كايخليك تخدم بالكلافيي
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      rotateY: direction > 0 ? 45 : -45
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      rotateY: 0
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      rotateY: direction < 0 ? 45 : -45
    })
  };

  return (
    <div className="app-container">
      <div className="glass-overlay"></div>
      
      <div className="content-wrapper">
        <header className="top-nav">
          <span className="logo">Livre: La Boîte à Merveilles</span>
          <span className="counter">{currentPage + 1} / {pages.length}</span>
        </header>

        <div className="scene">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="modern-card"
            >
              <div className="card-content">
                <h2 className="gradient-text">{pages[currentPage].title}</h2>
                <h3>{pages[currentPage].subtitle}</h3>
                
                {pages[currentPage].content && <p className="hero-text">{pages[currentPage].content}</p>}
                
                <div className="grid-items">
                  {pages[currentPage].items?.map((item, i) => (
                    <motion.div 
                      className="grid-item"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      key={i}
                    >
                      <strong>{item.h}</strong>
                      <p>{item.t}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="controls">
          <button onClick={prev}>← Précédent</button>
          <div className="hint">Utilisez les flèches du clavier ⌨</div>
          <button onClick={next}>Suivant →</button>
        </div>
      </div>
    </div>
  );
}

export default App;