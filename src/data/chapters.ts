export interface ChapterSection {
  title: string;
  items: ChapterItem[];
}

export type ChapterItem =
  | string
  | { type: 'formula'; content: string }
  | { type: 'highlight'; content: string }
  | { type: 'table'; content: string };

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  gradientClass: string;
  sections: ChapterSection[];
}

export const chapters: Chapter[] = [
  {
    id: 'chapter-1',
    number: 1,
    title: 'Chapitre I — Agents, marchés & circuit économique',
    subtitle: 'Les fondements de la macroéconomie',
    gradientClass: 'ch1',
    sections: [
      {
        title: 'Les 5 agents économiques (secteurs institutionnels)',
        items: [
          '<strong>Sociétés non financières</strong> : produisent des biens/services marchands NON financiers. Ressource principale = ventes (≥ 50%). Subdivisées en publiques, privées nationales, sous contrôle étranger. <em>Les entrepreneurs individuels → ménages.</em>',
          '<strong>Sociétés financières</strong> : produisent des services financiers. Comprend les institutions de crédit (collecte/redistribution des fonds) et les entreprises d\'assurance (primes volontaires ≠ cotisations sociales obligatoires).',
          '<strong>Administrations publiques</strong> : produisent des services non marchands + redistribuent les revenus. Ressources = prélèvements obligatoires (impôts + cotisations). 3 sous-secteurs : centrales, locales, sécurité sociale (CNSS, CNRPS).',
          '<strong>Ménages</strong> : fonction principale = consommation (+ production pour entrepreneurs individuels). Ressources = salaires, intérêts, dividendes, loyers, transferts.',
          '<strong>Reste du monde</strong> : pas un vrai secteur. Regroupe les unités NON résidentes. Unité résidente = opère ≥ 1 an sur le territoire économique.',
        ],
      },
      {
        title: 'Les 4 marchés principaux',
        items: [
          '<strong>Marché des biens & services</strong> → explique volume de production, niveau des prix, inflation',
          '<strong>Marché des facteurs (travail)</strong> → détermine emploi, chômage, taux de salaire',
          '<strong>Marchés financiers (monnaie)</strong> → détermine le taux d\'intérêt',
          '<strong>Marché des changes</strong> → détermine le taux de change (valeur monnaie nationale / monnaie étrangère)',
        ],
      },
      {
        title: 'Le circuit économique — 3 versions à connaître',
        items: [
          '<strong>2 agents</strong> (ménages + entreprises, fermé, sans État) : flux réels ↔ flux monétaires. Égalité : ',
          { type: 'formula', content: 'Y = C' },
          '<strong>3 agents</strong> (+ État) : État prélève impôts (T), dépense (G), s\'endette si déficit. Égalité : ',
          { type: 'formula', content: 'Y = C + I + G' },
          '<strong>4 agents</strong> (+ Reste du monde) : exportations (X) entrent dans le circuit, importations (M) en sortent (fuite). Égalité : ',
          { type: 'formula', content: 'Y = C + I + G + (X – M)' },
          { type: 'highlight', content: 'Principe clé : les dépenses d\'un agent = revenus de l\'autre → phénomène de <strong>circularité des flux</strong>' },
        ],
      },
    ],
  },
  {
    id: 'chapter-2',
    number: 2,
    title: 'Chapitre II — Consommation & Épargne',
    subtitle: 'Keynes + 4 théories alternatives',
    gradientClass: 'ch2',
    sections: [
      {
        title: 'La fonction keynésienne — à maîtriser absolument',
        items: [
          'Loi psychologique de Keynes : la consommation augmente avec le revenu, mais <em>moins que proportionnellement</em>.',
          { type: 'formula', content: 'C = C₀ + c·Yd &nbsp;&nbsp; (avec 0 < c < 1)' },
          { type: 'formula', content: 'S = –C₀ + s·Yd &nbsp;&nbsp; (avec s = 1 – c)' },
          '<strong>C₀</strong> = consommation incompressible (même si Yd = 0)',
          '<strong>Pmc</strong> (propension marginale à consommer) = dC/dYd = c = constante, 0 < c < 1',
          '<strong>PMC</strong> (propension MOYENNE à consommer) = C/Yd = (C₀/Yd) + c → décroissante, supérieure à Pmc',
          '<strong>Pms</strong> = dS/dYd = s = constante &nbsp;|&nbsp; <strong>PMS</strong> = S/Yd = croissante, inférieure à Pms',
          'Relations fondamentales : <strong>Pmc + Pms = 1</strong> et <strong>PMC + PMS = 1</strong>',
          '<strong>Seuil d\'épargne</strong> (YdE) : S = 0 ↔ C = Yd → ',
          { type: 'formula', content: 'YdE = C₀ / (1 – c)' },
        ],
      },
      {
        title: 'Exemple numérique type (à refaire à l\'exam)',
        items: [
          { type: 'formula', content: 'Si C₀ = 4, Pmc = 0,8 → C = 4 + 0,8·Yd &nbsp;&nbsp; S = –4 + 0,2·Yd &nbsp;&nbsp; YdE = 4/0,2 = 20' },
          'Pour Yd = 10 : C = 12, S = –2, PMC = 1,2, PMS = –0,2 → PMC + PMS = 1 ✓',
        ],
      },
      {
        title: 'Limites de Keynes',
        items: [
          '<strong>Kuznets</strong> : empiriquement, taux d\'épargne stable à long terme (pas de stagnation séculaire)',
          'Ne tient pas compte de la <strong>répartition des revenus</strong> (riches vs pauvres ont des Pmc différentes)',
          'Ne rend pas compte des ménages à revenus variables (agriculteurs → lissage intertemporel)',
          'Analyse <strong>statique</strong>, pas d\'arbitrage présent/futur, l\'épargne est un simple résidu',
        ],
      },
      {
        title: 'Les 4 théories alternatives',
        items: [
          '<span class="tag tag-blue">Fisher (1930)</span> Choix intertemporel sur 2 périodes. <strong>C dépend aussi du taux d\'intérêt réel (r)</strong>. Richesse W = Y₁ + Y₂/(1+r). Contrainte budgétaire : C₁ + C₂/(1+r) = W. ↑r → ↓C présente et ↑C future.',
          '<span class="tag tag-amber">Duesenberry (1949)</span> <strong>Effet cliquet</strong> : la consommation résiste à la baisse de revenu (les ménages maintiennent leur niveau de vie). 2 hypothèses : (1) imitation des groupes à revenus élevés → Pmc plus forte pour les pauvres ; (2) C dépend du revenu passé le plus élevé (Rmax). Brown (1952) : intègre la consommation passée C(t–1).',
          '<span class="tag tag-green">Friedman (1957)</span> Revenu courant = <strong>revenu permanent + revenu transitoire</strong>. Yt = Yt_P + Yt_T. Les ménages consomment principalement leur revenu permanent. Révision adaptive : Yt_P = λYt + (1–λ)Y(t–1)_P. Épargne ↑ pour revenus transitoires.',
          '<span class="tag tag-purple">Modigliani (1964)</span> <strong>Cycle de vie</strong> : les ménages épargnent pendant la vie active, désépargnent à la retraite. C = W₀/n + (e/n)·Y. Fonction agrégée : <strong>C = αW + βY</strong> → la consommation dépend du revenu ET de la richesse. Résout la contradiction entre Keynes et l\'histoire concrète.',
        ],
      },
    ],
  },
  {
    id: 'chapter-3',
    number: 3,
    title: 'Chapitre III — L\'investissement',
    subtitle: 'VAN, TRI, multiplicateur keynésien',
    gradientClass: 'ch3',
    sections: [
      {
        title: 'Définition et distinctions importantes',
        items: [
          '<strong>Investissement</strong> = acquisition de biens d\'équipement durables pour accroître la production future (usines, outillage, immobilier neuf, équipements collectifs).',
          'Exclus : achat de valeurs mobilières (simple transfert d\'actif) + revente de biens d\'équipement (simple transfert de propriété)',
          { type: 'formula', content: 'I = FBCF + ΔStock' },
          { type: 'formula', content: 'Investissement net = Investissement brut – Amortissements &nbsp;&nbsp; → Int = Ibt – δKt-1' },
        ],
      },
      {
        title: 'Critère 1 : La VAN (Valeur Actuelle Nette)',
        items: [
          { type: 'formula', content: 'VAN = RN₁/(1+r) + RN₂/(1+r)² + … + RNn/(1+r)ⁿ – I₀' },
          'Règle de décision : <strong>VAN > 0 → projet rentable</strong>, on investit',
          'Exemple : I₀=66085, RN₁=36000, RN₂=24000, RN₃=18000, r=8% → VAN=2113 > 0 ✓',
        ],
      },
      {
        title: 'Critère 2 : Le TRI (Taux de Rendement Interne = EMC de Keynes)',
        items: [
          'Le TRI (ρ) est le taux d\'actualisation qui annule la VAN (VAN = 0)',
          'Règle : <strong>ρ > r → investir</strong> ; plusieurs projets → classer par TRI décroissant, réaliser ceux dont ρ > r',
          'Exemple exam (6 projets) : classer A(25%), F(20%), D(14%), E(12%), B(8%), C(6%)',
          'Si r = 9% → réaliser A, F, D, E → Investissement cumulé = 430',
          { type: 'highlight', content: 'Conclusion : I = f(r) avec dI/dr < 0 &nbsp; ET &nbsp; I = f(Y) avec dI/dY > 0' },
        ],
      },
    ],
  },
  {
    id: 'chapter-4',
    number: 4,
    title: 'Chapitre IV — La monnaie',
    subtitle: 'Formes, offre, demande, équilibre monétaire',
    gradientClass: 'ch4',
    sections: [
      {
        title: 'Les formes de la monnaie (5 à connaître)',
        items: [
          '<strong>Monnaie-marchandise</strong> : bétail, céréales, poteries... usage utilitaire + monétaire',
          '<strong>Monnaie métallique</strong> : or, argent, cuivre. Avantages : inaltérable, divisible, transportable. Monnaie divisionnaire = alliage actuel (valeur ≠ coût de production)',
          '<strong>Papier-monnaie (fiduciaire)</strong> : billets + pièces. Valeur = celle mentionnée sur le billet',
          '<strong>Monnaie scripturale</strong> : dépôts à vue (comptes bancaires). Instruments : chèque, carte bancaire, virement, prélèvement',
          '<strong>Monnaie électronique</strong> : cartes prépayées, unités électroniques transférées',
        ],
      },
      {
        title: 'Masse monétaire',
        items: [
          { type: 'formula', content: 'M1 = Billets & pièces (monnaie fiduciaire) + Dépôts à vue (monnaie scripturale)' },
          { type: 'formula', content: 'M2 = M1 + Quasi-monnaie (dépôts à terme, livrets, certificats de dépôt, devises)' },
        ],
      },
      {
        title: 'Les 3 motifs de détention de monnaie (Keynes)',
        items: [
          '<span class="tag tag-green">Transaction</span> Décalage recettes/dépenses dans le temps. MT = kPY = kY (avec k = 1/v). MT/P = f(Y), dMT/dY > 0',
          '<span class="tag tag-amber">Précaution</span> Dépenses imprévues futures. Aussi f(Y). Par simplification, regroupée avec MT.',
          '<span class="tag tag-purple">Spéculation</span> Arbitrage monnaie/titres. MS = f(R) avec dMS/dR < 0. Si R élevé → on achète des titres → MS ↓. Si R minimal → trappe à liquidité → MS = ∞',
        ],
      },
      {
        title: 'Demande globale de monnaie & équilibre',
        items: [
          { type: 'formula', content: 'Md = MT + MS = kY + B – gR' },
          { type: 'formula', content: 'Équilibre : Mo = Md → R = (kY + B – M₀ᵒ) / g' },
          '↑Y → ↑R (financement de la production supplémentaire → ↑offre de titres → ↓cours → ↑R)',
          '↑Mo → ↓R (banques achètent titres → ↑cours titres → ↓R)',
          { type: 'highlight', content: 'Trappe à liquidité : R = Rmin. La politique monétaire expansive n\'a PLUS d\'effet sur R.' },
        ],
      },
    ],
  },
  {
    id: 'chapter-5',
    number: 5,
    title: 'Chapitre V — Le marché du travail',
    subtitle: 'Approche classique vs keynésienne',
    gradientClass: 'ch5',
    sections: [
      {
        title: 'Approche classique — hypothèses de base',
        items: [
          'Concurrence parfaite, information parfaite, agents rationnels, pas de syndicats',
          'Travailleurs raisonnent en <strong>salaire réel</strong> (wr = w/P), prix et salaires sont flexibles',
        ],
      },
      {
        title: 'Offre de travail (classique)',
        items: [
          'Ménage maximise U(C, L) sous contrainte : wLo = PC. Résultat :',
          { type: 'formula', content: 'Lᵒ = f(wr) avec dLᵒ/dwr > 0 (relation croissante avec le salaire réel)' },
          'Se déplace si : variation de la population active OU variation des préférences loisir/consommation',
        ],
      },
      {
        title: 'Demande de travail (classique)',
        items: [
          'Entreprises maximisent Π = PY – wL – F. Condition : <strong>productivité marginale du travail = wr</strong>',
          { type: 'formula', content: 'Ld = f(wr) avec dLd/dwr < 0 (relation décroissante)' },
          'Se déplace si : ΔK ou ΔA (progrès technique) → déplacement vers la droite',
        ],
      },
      {
        title: 'Équilibre classique → PLEIN EMPLOI',
        items: [
          { type: 'formula', content: 'Lᵒ(wr) = Ld(wr) → (L*, wr*) → Y* = f(L*)' },
          'Chômage volontaire UNIQUEMENT (refus de travailler au salaire du marché). Pas de chômage involontaire.',
        ],
      },
      {
        title: 'Approche keynésienne — critique et équilibre de sous-emploi',
        items: [
          'Keynes accepte la demande de travail classique mais critique l\'offre :',
          '<strong>1. Illusion monétaire</strong> : les travailleurs raisonnent en salaire NOMINAL (pas réel)',
          '<strong>2. Rigidité à la baisse</strong> : les syndicats empêchent la baisse du salaire nominal sous w₀ (salaire minimum)',
          '<strong>3.</strong> Il existe LP travailleurs acceptant w₀ ; les autres exigent davantage',
          { type: 'highlight', content: 'Keynésien : niveau emploi déterminé par la <strong>demande effective</strong>, pas par l\'offre/demande de travail.<br/>Demande effective → Production → Emploi. Si Y* insuffisant → L* < LP → chômage involontaire.' },
          'Solution : politiques de relance de l\'État pour ↑ demande effective → ↑ production → ↑ emploi jusqu\'à LP',
        ],
      },
      {
        title: 'Tableau comparatif',
        items: [
          { type: 'table', content: JSON.stringify({
            headers: ['Critère', 'Classiques', 'Keynes'],
            rows: [
              ['Salaire raisonné', 'Réel (wr)', 'Nominal (w)'],
              ['Flexibilité salariale', 'Parfaite (hausse & baisse)', 'Rigide à la baisse'],
              ['Équilibre obtenu', 'Plein emploi', 'Sous-emploi possible'],
              ['Chômage', 'Volontaire uniquement', 'Involontaire possible'],
              ['Déterminant emploi', 'Marché du travail', 'Demande effective'],
              ['Rôle de l\'État', 'Inutile', 'Nécessaire'],
            ]
          }) },
        ],
      },
    ],
  },
  {
    id: 'chapter-6',
    number: 6,
    title: 'Chapitre VI — Politique économique (IS-LM)',
    subtitle: 'Multiplicateur, IS, LM, politiques budgétaire & monétaire',
    gradientClass: 'ch6',
    sections: [
      {
        title: 'Le multiplicateur keynésien — économie à 2 agents',
        items: [
          { type: 'formula', content: 'Y = (1/s) · A₀ = μ · A₀ &nbsp;&nbsp; où A₀ = C₀ + I₀, μ = 1/s > 1' },
          'Exemple : C = 100 + 0,8Y, I = 300 → μ = 1/0,2 = 5, A₀ = 400 → Y = 2000',
          'ΔI = 100 → ΔY = 5 × 100 = 500 (effet cumulatif : chaque ↑ demande → ↑ production → ↑ revenus → ↑ demande...)',
        ],
      },
      {
        title: 'Économie à 4 agents — multiplicateur réduit',
        items: [
          { type: 'formula', content: 'Y = (1 / (s + ct + m)) · A₀ = μ · A₀' },
          'A₀ = C₀ – cT₀ + I₀ + G₀ + X₀ – Mp₀',
          'Les <strong>fuites endogènes</strong> s (épargne), t (impôts), m (importations) réduisent le multiplicateur',
        ],
      },
      {
        title: 'La courbe IS (marché des biens)',
        items: [
          { type: 'formula', content: 'Y_IS = (A₀ – br) / h &nbsp;&nbsp; avec h = 1 – c – i + ct + m' },
          'IS est <strong>décroissante</strong> dans (Y, r) : dY/dr = –b/h < 0',
          'Se déplace (parallèlement) si A₀ change : ↑G, ↓T₀, ↑I₀, ↑X₀ → IS se déplace à droite',
        ],
      },
      {
        title: 'La courbe LM (marché monétaire)',
        items: [
          { type: 'formula', content: 'Y_LM = (M₀ᵒ – B + gr) / k' },
          'LM est <strong>croissante</strong> dans (Y, r) : dY/dr = g/k > 0',
          '3 zones : verticale (r > rmax = zone classique), normale (rmin < r < rmax), horizontale (r = rmin = trappe à liquidité)',
          'Se déplace si ΔMo : ↑Mo → LM vers la droite → ↓r',
        ],
      },
      {
        title: 'Équilibre IS-LM',
        items: [
          { type: 'formula', content: 'r* = (kA₀ – hM₀ᵒ + hB) / (hg + kb)' },
          { type: 'formula', content: 'Y* = (gA₀ + bM₀ᵒ – bB) / (bk + gh)' },
          'Cet équilibre peut correspondre à du sous-emploi → intervention de l\'État nécessaire',
        ],
      },
      {
        title: 'Efficacité des politiques économiques — tableau synthèse',
        items: [
          { type: 'table', content: JSON.stringify({
            headers: ['Zone / Politique', 'Budgétaire (↑G ou ↓T)', 'Monétaire (↑Mo)'],
            rows: [
              ['Cas général (rmin < r < rmax)', 'Efficace (↑Y et ↑r)', 'Efficace (↑Y et ↓r)'],
              ['Trappe à liquidité (r = rmin)', 'Efficace (↑Y et r constant)', 'Inefficace'],
              ['Zone classique (r > rmax)', 'Inefficace (↑r seulement)', 'Efficace (↑Y et ↓r)'],
            ]
          }) },
        ],
      },
      {
        title: 'Mécanismes à expliquer à l\'examen',
        items: [
          '<strong>Politique budgétaire expansive</strong> : ↑G → ↑demande effective → ↑Y. Mais l\'État émet des titres → ↑offre titres → ↓cours → ↑r → effet d\'éviction sur l\'investissement (sauf trappe à liquidité)',
          '<strong>Politique monétaire expansive</strong> : ↑Mo → banques achètent titres → ↑cours titres → ↓r → ↑investissement → ↑demande effective → ↑Y (sauf trappe à liquidité)',
        ],
      },
    ],
  },
];
