import type { Chapter } from '../data/chapters';
import { chapters } from '../data/chapters';

interface HomeProps {
  onSelectChapter: (id: string) => void;
  onShowGlossary: () => void;
}

export default function Home({ onSelectChapter, onShowGlossary }: HomeProps) {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Résumé de cours 2024</span>
          <h1 className="hero-title">Économie Générale</h1>
          <p className="hero-subtitle">
            Maîtrisez les concepts fondamentaux de la macroéconomie, du circuit économique aux modèles IS-LM, avec des résumés structurés et des formules clés.
          </p>
        </div>
      </section>

      <div className="section-header" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800 }}>Explorez les chapitres</h2>
        <p style={{ fontSize: '14px', color: 'var(--color-text-2)' }}>Sélectionnez un module pour voir le résumé détaillé.</p>
      </div>

      <div className="home-grid">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="chapter-card"
            onClick={(e) => {
              e.preventDefault();
              onSelectChapter(chapter.id);
            }}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="chapter-card-header">
              <span className="chapter-card-num">Chapitre {chapter.number}</span>
              <div className={`chapter-card-icon ${chapter.gradientClass}`}>
                {chapter.number}
              </div>
            </div>
            <h3 className="chapter-card-title">{chapter.title}</h3>
            <p className="chapter-card-desc">{chapter.subtitle}</p>
            <div className="chapter-card-footer">
              Lire le résumé
            </div>
          </a>
        ))}
      </div>

      <section className="glossary-preview">
        <h2 className="glossary-preview-title">Besoin d'un coup d'œil rapide ?</h2>
        <p style={{ color: 'var(--color-text-2)', marginBottom: '24px' }}>
          Consultez le glossaire complet des termes et variables économiques pour une révision express.
        </p>
        <button 
          className="hero-cta" 
          style={{ background: 'transparent', color: '#0f172a', border: '1px solid #0f172a', cursor: 'pointer' }}
          onClick={onShowGlossary}
        >
          Voir le Glossaire
        </button>
      </section>
      
      <div id="glossary-anchor" style={{ height: '60px' }}></div>
    </div>
  );
}
