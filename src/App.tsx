import { useState, useEffect, useCallback } from 'react';
import type { MouseEvent } from 'react';
import { chapters, type Chapter, type ChapterItem } from './data/chapters';

function renderItem(item: ChapterItem, idx: number) {
  if (typeof item === 'string') {
    return <div key={idx} className="item" dangerouslySetInnerHTML={{ __html: item }} />;
  }
  if (item.type === 'formula') {
    return <div key={idx} className="formula">{item.content}</div>;
  }
  if (item.type === 'highlight') {
    return <div key={idx} className="highlight" dangerouslySetInnerHTML={{ __html: item.content }} />;
  }
  if (item.type === 'table') {
    const data = JSON.parse(item.content) as { headers: string[]; rows: string[][] };
    return (
      <table key={idx} className="table">
        <thead>
          <tr>
            {data.headers.map((h, i) => (
              <th key={i} dangerouslySetInnerHTML={{ __html: h }} />
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} dangerouslySetInnerHTML={{ __html: cell }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return null;
}

function ChapterContent({ chapter }: { chapter: Chapter }) {
  return (
    <div className="chapter" id={chapter.id}>
      <div className="chapter-body open">
        {chapter.sections.map((section, sIdx) => (
          <div className="section" key={sIdx}>
            <div className="section-title">{section.title}</div>
            {section.items.map((item, iIdx) => renderItem(item, iIdx))}
          </div>
        ))}
      </div>
    </div>
  );
}

import Home from './components/Home';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [showGlossary, setShowGlossary] = useState(false);

  const showHome = useCallback(() => {
    setActiveChapter(null);
    setShowGlossary(false);
  }, []);

  const showChapter = useCallback((chapterId: string) => {
    setActiveChapter(chapterId);
    const el = document.getElementById(chapterId);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
    }
  }, []);

  const handleShowGlossary = useCallback(() => {
    setShowGlossary(true);
    setTimeout(() => {
      const el = document.getElementById('home');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#chapter-(\d+)$/);
      if (!match) {
        showHome();
        return;
      }
      showChapter(`chapter-${match[1]}`);
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, [showHome, showChapter]);

  return (
    <div className="container">
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-header">
            <div className="sidebar-title">Economie Generale</div>
            <div className="sidebar-subtitle">Choisis un chapitre pour afficher le resume</div>
          </div>
          <div className="sidebar-list">
            <a
              className={`side-link${activeChapter === null ? ' active' : ''}`}
              href="#"
              onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                showHome();
                window.location.hash = '';
              }}
            >
              <div className="side-link-inner" style={{ background: activeChapter === null ? 'rgba(59, 130, 246, 0.05)' : 'transparent' }}>
                <div className="side-link-title">Accueil</div>
                <div className="side-link-subtitle">Page d'introduction</div>
              </div>
            </a>
            <div style={{ padding: '4px 10px', fontSize: '11px', fontWeight: 700, color: 'var(--color-text-3)', textTransform: 'uppercase', marginTop: '8px' }}>Chapitres</div>
            {chapters.map((ch) => (
              <a
                key={ch.id}
                className={`side-link${activeChapter === ch.id ? ' active' : ''}`}
                href={`#${ch.id}`}
                onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  showChapter(ch.id);
                  window.location.hash = ch.id;
                }}
              >
                <div className={`side-link-inner ${ch.gradientClass}`}>
                  <div className="side-link-title">Chapitre {ch.number}</div>
                  <div className="side-link-subtitle">{ch.subtitle}</div>
                </div>
              </a>
            ))}
          </div>
        </aside>

        <main className="main">
          {activeChapter === null && (
            <>
              <Home onSelectChapter={showChapter} onShowGlossary={handleShowGlossary} />
              {showGlossary && (
                <div id="home" className="glossary">
                  <div className="glossary-title">GLOSSAIRE — ÉCONOMIE GÉNÉRALE (1ère année)</div>

              <div className="glossary-section">
                <div className="glossary-heading">CHAPITRE II — CONSOMMATION & ÉPARGNE</div>
                <div className="glossary-row"><span className="glossary-key">Yd</span><span className="glossary-desc">Revenu disponible = Y – T (revenu après impôts)</span></div>
                <div className="glossary-row"><span className="glossary-key">C</span><span className="glossary-desc">Consommation des ménages</span></div>
                <div className="glossary-row"><span className="glossary-key">S</span><span className="glossary-desc">Épargne des ménages = Yd – C</span></div>
                <div className="glossary-row"><span className="glossary-key">C₀</span><span className="glossary-desc">Consommation incompressible (autonome) : niveau minimal de consommation même si Yd = 0 (minimum vital)</span></div>
                <div className="glossary-row"><span className="glossary-key">c</span><span className="glossary-desc">Propension marginale à consommer (= Pmc)</span></div>
                <div className="glossary-row"><span className="glossary-key">s</span><span className="glossary-desc">Propension marginale à épargner (= Pms) = 1 – c</span></div>
                <div className="glossary-row"><span className="glossary-key">Pmc</span><span className="glossary-desc">Propension Marginale à Consommer = ΔC / ΔYd — constante, 0 &lt; Pmc &lt; 1</span></div>
                <div className="glossary-row"><span className="glossary-key">Pms</span><span className="glossary-desc">Propension Marginale à Épargner = ΔS / ΔYd — constante, 0 &lt; Pms &lt; 1</span></div>
                <div className="glossary-row"><span className="glossary-key">PMC</span><span className="glossary-desc">Propension Moyenne à Consommer = C / Yd — décroissante, PMC &gt; Pmc</span></div>
                <div className="glossary-row"><span className="glossary-key">PMS</span><span className="glossary-desc">Propension Moyenne à Épargner = S / Yd — croissante, PMS &lt; Pms</span></div>
                <div className="glossary-row"><span className="glossary-key">YdE</span><span className="glossary-desc">Seuil d&apos;épargne : niveau de Yd où S = 0 (C = Yd) — YdE = C₀ / (1 – c)</span></div>
                <div className="glossary-formulas">
                  C = C₀ + c·Yd &nbsp;&nbsp;&nbsp; S = –C₀ + s·Yd &nbsp;&nbsp;&nbsp; Pmc + Pms = 1 &nbsp;&nbsp;&nbsp; PMC + PMS = 1
                </div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">CHAPITRE II — THÉORIES ALTERNATIVES</div>
                <div className="glossary-row"><span className="glossary-key">W</span><span className="glossary-desc">Richesse = somme des revenus actualisés = Y₁ + Y₂/(1+r)</span></div>
                <div className="glossary-row"><span className="glossary-key">r</span><span className="glossary-desc">Taux d&apos;intérêt réel</span></div>
                <div className="glossary-row"><span className="glossary-key">Yt_P</span><span className="glossary-desc">Revenu permanent : part stable et durable du revenu</span></div>
                <div className="glossary-row"><span className="glossary-key">Yt_T</span><span className="glossary-desc">Revenu transitoire : part temporaire, non anticipée</span></div>
                <div className="glossary-row"><span className="glossary-key">λ</span><span className="glossary-desc">Coefficient d&apos;ajustement du revenu permanent (0 &lt; λ &lt; 1)</span></div>
                <div className="glossary-row"><span className="glossary-key">k</span><span className="glossary-desc">Propension à consommer le revenu permanent (Friedman)</span></div>
                <div className="glossary-row"><span className="glossary-key">α</span><span className="glossary-desc">Propension marginale à consommer la richesse (Modigliani)</span></div>
                <div className="glossary-row"><span className="glossary-key">β</span><span className="glossary-desc">Propension marginale à consommer le revenu (Modigliani)</span></div>
                <div className="glossary-row"><span className="glossary-key">Rmax</span><span className="glossary-desc">Revenu passé le plus élevé (Duesenberry)</span></div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">CHAPITRE III — INVESTISSEMENT</div>
                <div className="glossary-row"><span className="glossary-key">I</span><span className="glossary-desc">Investissement privé des entreprises</span></div>
                <div className="glossary-row"><span className="glossary-key">I₀</span><span className="glossary-desc">Investissement autonome (ne dépend pas de Y ni r)</span></div>
                <div className="glossary-row"><span className="glossary-key">Ibt</span><span className="glossary-desc">Investissement brut (inclut les amortissements)</span></div>
                <div className="glossary-row"><span className="glossary-key">Int</span><span className="glossary-desc">Investissement net = accroissement du stock de capital</span></div>
                <div className="glossary-row"><span className="glossary-key">FBCF</span><span className="glossary-desc">Formation Brute de Capital Fixe</span></div>
                <div className="glossary-row"><span className="glossary-key">δ</span><span className="glossary-desc">Taux de dépréciation du capital (amortissement)</span></div>
                <div className="glossary-row"><span className="glossary-key">K</span><span className="glossary-desc">Stock de capital</span></div>
                <div className="glossary-row"><span className="glossary-key">VAN</span><span className="glossary-desc">Valeur Actuelle Nette = Σ[RNt/(1+r)^t] – I₀ — si VAN &gt; 0 → projet rentable</span></div>
                <div className="glossary-row"><span className="glossary-key">RN</span><span className="glossary-desc">Recettes Nettes futures attendues du projet</span></div>
                <div className="glossary-row"><span className="glossary-key">TRI (ρ)</span><span className="glossary-desc">Taux de Rendement Interne : taux qui annule la VAN — si ρ &gt; r → investir</span></div>
                <div className="glossary-row"><span className="glossary-key">EMC</span><span className="glossary-desc">Efficacité Marginale du Capital (= TRI chez Keynes)</span></div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">CHAPITRE IV — MONNAIE</div>
                <div className="glossary-row"><span className="glossary-key">M1</span><span className="glossary-desc">Monnaie fiduciaire (billets+pièces) + Dépôts à vue</span></div>
                <div className="glossary-row"><span className="glossary-key">M2</span><span className="glossary-desc">M1 + Quasi-monnaie (dépôts à terme, livrets, devises)</span></div>
                <div className="glossary-row"><span className="glossary-key">Mo</span><span className="glossary-desc">Offre de monnaie (exogène, fixée par la Banque centrale)</span></div>
                <div className="glossary-row"><span className="glossary-key">Md</span><span className="glossary-desc">Demande de monnaie totale = MT + MS</span></div>
                <div className="glossary-row"><span className="glossary-key">MT</span><span className="glossary-desc">Demande de monnaie pour motif de Transaction (et précaution) — MT = kPY = kY (si P = 1)</span></div>
                <div className="glossary-row"><span className="glossary-key">MS</span><span className="glossary-desc">Demande de monnaie pour motif de Spéculation — MS = B – gR → relation décroissante avec R</span></div>
                <div className="glossary-row"><span className="glossary-key">v</span><span className="glossary-desc">Vitesse de circulation monétaire (nb de fois qu&apos;une unité change de main par an)</span></div>
                <div className="glossary-row"><span className="glossary-key">k</span><span className="glossary-desc">Coefficient d&apos;encaisse = 1/v</span></div>
                <div className="glossary-row"><span className="glossary-key">P</span><span className="glossary-desc">Niveau général des prix (NGP)</span></div>
                <div className="glossary-row"><span className="glossary-key">R</span><span className="glossary-desc">Taux d&apos;intérêt nominal</span></div>
                <div className="glossary-row"><span className="glossary-key">Rmax</span><span className="glossary-desc">Taux d&apos;intérêt maximum : MS = 0 (tout placé en titres)</span></div>
                <div className="glossary-row"><span className="glossary-key">Rmin</span><span className="glossary-desc">Taux d&apos;intérêt minimum : MS = ∞ → trappe à liquidité</span></div>
                <div className="glossary-row"><span className="glossary-key">CT</span><span className="glossary-desc">Cours des titres (relation inverse avec R)</span></div>
                <div className="glossary-formulas">
                  Équilibre monétaire : Mo = Md → R = (kY + B – Mo) / g
                </div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">CHAPITRE V — MARCHÉ DU TRAVAIL</div>
                <div className="glossary-row"><span className="glossary-key">L</span><span className="glossary-desc">Quantité de travail / loisir</span></div>
                <div className="glossary-row"><span className="glossary-key">Lᵒ</span><span className="glossary-desc">Offre de travail (des ménages)</span></div>
                <div className="glossary-row"><span className="glossary-key">Ld</span><span className="glossary-desc">Demande de travail (des entreprises)</span></div>
                <div className="glossary-row"><span className="glossary-key">L*</span><span className="glossary-desc">Niveau d&apos;emploi d&apos;équilibre</span></div>
                <div className="glossary-row"><span className="glossary-key">LP</span><span className="glossary-desc">Niveau de plein emploi (population active disponible)</span></div>
                <div className="glossary-row"><span className="glossary-key">L̄</span><span className="glossary-desc">Temps total disponible par période</span></div>
                <div className="glossary-row"><span className="glossary-key">w</span><span className="glossary-desc">Taux de salaire nominal</span></div>
                <div className="glossary-row"><span className="glossary-key">wr</span><span className="glossary-desc">Taux de salaire réel = w / P</span></div>
                <div className="glossary-row"><span className="glossary-key">w₀</span><span className="glossary-desc">Salaire nominal minimum (plancher keynésien)</span></div>
                <div className="glossary-row"><span className="glossary-key">Π</span><span className="glossary-desc">Profit de l&apos;entreprise = PY – wL – F</span></div>
                <div className="glossary-row"><span className="glossary-key">PMT(L)</span><span className="glossary-desc">Productivité Marginale du Travail = df/dL — Condition d&apos;équilibre classique : PMT = wr</span></div>
                <div className="glossary-formulas">
                  Règle des entreprises : PMT = wr (maximisation du profit) &nbsp;&nbsp;&nbsp; Règle classique : Lᵒ(wr) = Ld(wr) → plein emploi &nbsp;&nbsp;&nbsp; Règle keynésienne : Emploi déterminé par la demande effective
                </div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">CHAPITRE VI — POLITIQUE ÉCONOMIQUE &amp; IS-LM</div>
                <div className="glossary-row"><span className="glossary-key">Y</span><span className="glossary-desc">PIB / Revenu national / Production</span></div>
                <div className="glossary-row"><span className="glossary-key">T</span><span className="glossary-desc">Impôts et charges fiscales = T₀ + t·Y</span></div>
                <div className="glossary-row"><span className="glossary-key">T₀</span><span className="glossary-desc">Impôts autonomes (ne dépendent pas de Y)</span></div>
                <div className="glossary-row"><span className="glossary-key">t</span><span className="glossary-desc">Taux d&apos;imposition marginal (fuite endogène)</span></div>
                <div className="glossary-row"><span className="glossary-key">G</span><span className="glossary-desc">Dépenses publiques (autonomes = G₀)</span></div>
                <div className="glossary-row"><span className="glossary-key">X</span><span className="glossary-desc">Exportations (autonomes = X₀)</span></div>
                <div className="glossary-row"><span className="glossary-key">Mp</span><span className="glossary-desc">Importations = Mp₀ + m·Y</span></div>
                <div className="glossary-row"><span className="glossary-key">m</span><span className="glossary-desc">Propension marginale à importer (fuite endogène)</span></div>
                <div className="glossary-row"><span className="glossary-key">A₀</span><span className="glossary-desc">Dépenses autonomes = C₀ – cT₀ + I₀ + G₀ + X₀ – Mp₀</span></div>
                <div className="glossary-row"><span className="glossary-key">μ</span><span className="glossary-desc">Multiplicateur keynésien — éco. à 2 agents : μ = 1/s — éco. à 4 agents : μ = 1/(s + ct + m)</span></div>
                <div className="glossary-row"><span className="glossary-key">i</span><span className="glossary-desc">Sensibilité de l&apos;investissement au niveau de production</span></div>
                <div className="glossary-row"><span className="glossary-key">b</span><span className="glossary-desc">Sensibilité de l&apos;investissement au taux d&apos;intérêt</span></div>
                <div className="glossary-row"><span className="glossary-key">h</span><span className="glossary-desc">1 – c – i + ct + m (pente IS)</span></div>
                <div className="glossary-row"><span className="glossary-key">g</span><span className="glossary-desc">Sensibilité de la demande de spéculation au taux d&apos;intérêt</span></div>
                <div className="glossary-row"><span className="glossary-key">B</span><span className="glossary-desc">Constante de la demande de spéculation</span></div>
                <div className="glossary-row"><span className="glossary-key">IS</span><span className="glossary-desc">Investment-Saving : lieu des (Y, r) qui équilibrent le marché des biens et services — Y_IS = (A₀ – b·r) / h [décroissante dans (Y,r)]</span></div>
                <div className="glossary-row"><span className="glossary-key">LM</span><span className="glossary-desc">Liquidity-Money : lieu des (Y, r) qui équilibrent le marché de la monnaie — Y_LM = (Mo – B + g·r) / k [croissante dans (Y,r)]</span></div>
                <div className="glossary-row"><span className="glossary-key">Y*</span><span className="glossary-desc">Production d&apos;équilibre IS-LM — Y* = (g·A₀ + b·Mo – b·B) / (bk + gh)</span></div>
                <div className="glossary-row"><span className="glossary-key">r*</span><span className="glossary-desc">Taux d&apos;intérêt d&apos;équilibre IS-LM — r* = (k·A₀ – h·Mo + h·B) / (hg + kb)</span></div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">ZONES DE LA COURBE LM</div>
                <div className="glossary-row"><span className="glossary-key">Zone normale</span><span className="glossary-desc">rmin &lt; r &lt; rmax : les deux politiques fonctionnent</span></div>
                <div className="glossary-row"><span className="glossary-key">Trappe à liquidité</span><span className="glossary-desc">r = rmin : pol. budgétaire (Efficace) | pol. monétaire (Inefficace)</span></div>
                <div className="glossary-row"><span className="glossary-key">Zone classique</span><span className="glossary-desc">r &gt; rmax : pol. budgétaire (Inefficace) | pol. monétaire (Efficace)</span></div>
              </div>

              <div className="glossary-section">
                <div className="glossary-heading">CIRCUIT ÉCONOMIQUE</div>
                <div className="glossary-formulas">
                  2 agents → Y = C &nbsp;&nbsp;&nbsp; 3 agents → Y = C + I + G &nbsp;&nbsp;&nbsp; 4 agents → Y = C + I + G + (X – M)
                </div>
                <div className="glossary-row"><span className="glossary-key">Fuites endogènes</span><span className="glossary-desc">s (épargne) | t (impôts) | m (importations) — Plus les fuites sont élevées, plus μ est faible</span></div>
              </div>
            </div>
          )}
        </>
      )}

          {activeChapter !== null && (
            <div id="chapters">
              {chapters.map((ch) => {
                if (activeChapter === ch.id) {
                  return <ChapterContent key={ch.id} chapter={ch} />;
                }
                return null;
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
