/* ============================================================================
   SVT Terminale — Révisions BAC (v5)
   Copyright (c) 2026 Joris Caccamo — Tous droits réservés.
   MODULE D'ANIMATIONS SVG INTERACTIVES (MODE SOMBRE ADAPTATIF + FLUX ANIMÉS)
   ============================================================================ */

const SVG_COPYRIGHT_META = '<metadata>Copyright © 2026 Joris Caccamo — Tous droits réservés</metadata>';

function renderAnimationSvg(animId, stepNum) {
  if (animId === 'reflexe') {
    const contracted = stepNum === 6;
    const muscleX = contracted ? 32 : 20;
    const muscleW = contracted ? 106 : 130;
    const muscleY = contracted ? 137 : 142;
    const muscleH = contracted ? 52 : 42;
    return `
      <svg viewBox="0 0 360 230" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Animation de l'arc réflexe myotatique">
        ${SVG_COPYRIGHT_META}
        <defs>
          <marker id="arr-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
          </marker>
          <marker id="arr-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
          </marker>
        </defs>

        <!-- Légende rapide -->
        <text x="14" y="18" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Clique un numéro ou utilise Lecture auto</text>

        <!-- Muscle & Tendon -->
        <line x1="${muscleX + muscleW}" y1="163" x2="188" y2="163" stroke="var(--svg-muted)" stroke-width="5.5" stroke-linecap="round"/>
        <text x="172" y="180" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-sub)">Tendon</text>
        <rect x="${muscleX}" y="${muscleY}" width="${muscleW}" height="${muscleH}" rx="20"
              class="svg-smooth ${stepNum === 1 || contracted ? 'svg-pulse' : ''}"
              fill="${contracted ? '#ef4444' : (stepNum === 1 ? '#fca5a5' : 'var(--svg-soft)')}"
              stroke="${stepNum === 1 || contracted ? '#dc2626' : 'var(--svg-muted)'}" stroke-width="2.5"/>
        <text x="${muscleX + muscleW / 2}" y="167" text-anchor="middle" font-size="10.5" font-weight="bold" fill="${contracted ? '#ffffff' : 'var(--svg-ink)'}">
          ${contracted ? 'Muscle contracté !' : (stepNum === 1 ? 'Muscle étiré !' : 'Muscle extenseur')}
        </text>

        <!-- Marteau réflexe (étape 1) -->
        ${stepNum === 1 ? `
          <g class="svg-float">
            <line x1="204" y1="138" x2="182" y2="154" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="175,150 189,144 184,160" fill="#f59e0b"/>
          </g>
        ` : ''}

        <!-- Moelle épinière -->
        <ellipse cx="288" cy="108" rx="58" ry="74" fill="var(--svg-card)" stroke="var(--svg-muted)" stroke-width="2"/>
        <path d="M268,68 Q288,88 308,68 Q318,108 308,148 Q288,128 268,148 Q258,108 268,68 Z"
              fill="var(--svg-soft)" stroke="var(--svg-sub)" stroke-width="1.5"/>
        <text x="288" y="198" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-sub)">Moelle épinière</text>
        <text x="288" y="45" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#3b82f6">Racine dorsale</text>
        <text x="288" y="176" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#10b981">Racine ventrale</text>

        <!-- Voie afférente (sensitive) -->
        <path d="M 65 148 C 65 48, 175 48, 270 84" fill="none"
              stroke="${stepNum === 3 ? '#3b82f6' : (stepNum > 3 ? '#60a5fa' : 'var(--svg-line)')}"
              stroke-width="${stepNum === 3 ? '4' : '2.5'}"
              class="${stepNum === 3 ? 'svg-flow' : ''}"
              marker-end="${stepNum >= 3 ? 'url(#arr-blue)' : ''}"/>
        <circle cx="185" cy="56" r="8.5" fill="${stepNum >= 3 ? '#3b82f6' : 'var(--svg-line)'}"/>
        <text x="185" y="42" text-anchor="middle" font-size="7.5" font-weight="bold" fill="var(--svg-sub)">Ganglion</text>

        <!-- Voie efférente (motrice) -->
        <path d="M 270 130 C 210 138, 145 122, 112 152" fill="none"
              stroke="${stepNum === 5 ? '#10b981' : (stepNum > 5 ? '#34d399' : 'var(--svg-line)')}"
              stroke-width="${stepNum === 5 ? '4' : '2.5'}"
              class="${stepNum === 5 ? 'svg-flow' : ''}"
              marker-end="${stepNum >= 5 ? 'url(#arr-green)' : ''}"/>

        <!-- Étapes cliquables 1 à 6 -->
        <g onclick="selectAnimStep(1)" class="cursor-pointer">
          <circle cx="174" cy="134" r="12.5" fill="${stepNum === 1 ? '#f59e0b' : '#64748b'}" stroke="#fff" stroke-width="2"/>
          <text x="174" y="138" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">1</text>
        </g>
        <g onclick="selectAnimStep(2)" class="cursor-pointer">
          <ellipse cx="65" cy="152" rx="18" ry="7" fill="${stepNum === 2 ? '#3b82f6' : '#93c5fd'}" class="${stepNum === 2 ? 'svg-pulse' : ''}"/>
          <circle cx="42" cy="126" r="12.5" fill="${stepNum === 2 ? '#3b82f6' : '#64748b'}" stroke="#fff" stroke-width="2"/>
          <text x="42" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">2</text>
        </g>
        <g onclick="selectAnimStep(3)" class="cursor-pointer">
          <circle cx="136" cy="40" r="12.5" fill="${stepNum === 3 ? '#2563eb' : '#64748b'}" stroke="#fff" stroke-width="2"/>
          <text x="136" y="44" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">3</text>
        </g>
        <g onclick="selectAnimStep(4)" class="cursor-pointer">
          ${stepNum === 4 ? `<circle cx="277" cy="105" r="19" fill="none" stroke="#8b5cf6" stroke-width="2.5" class="svg-pulse"/>` : ''}
          <circle cx="277" cy="105" r="12.5" fill="${stepNum === 4 ? '#8b5cf6' : '#64748b'}" stroke="#fff" stroke-width="2"/>
          <text x="277" y="109" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">4</text>
        </g>
        <g onclick="selectAnimStep(5)" class="cursor-pointer">
          <circle cx="198" cy="116" r="12.5" fill="${stepNum === 5 ? '#10b981' : '#64748b'}" stroke="#fff" stroke-width="2"/>
          <text x="198" y="120" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">5</text>
        </g>
        <g onclick="selectAnimStep(6)" class="cursor-pointer">
          <circle cx="108" cy="196" r="12.5" fill="${stepNum === 6 ? '#ef4444' : '#64748b'}" stroke="#fff" stroke-width="2"/>
          <text x="108" y="200" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">6</text>
          <text x="128" y="200" font-size="8" font-weight="bold" fill="${stepNum === 6 ? '#ef4444' : 'var(--svg-sub)'}">Plaque motrice (ACh)</text>
        </g>
      </svg>
    `;
  }

  if (animId === 'sarcomere') {
    const shift = stepNum === 3 ? 30 : (stepNum === 4 ? 14 : 0);
    const attached = stepNum === 2 || stepNum === 3;
    const headTipOffset = stepNum === 2 ? -10 : (stepNum === 3 ? 18 : 0);
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Cycle de contraction du sarcomère">
        ${SVG_COPYRIGHT_META}
        <!-- Zone H / centre sarcomère -->
        <line x1="180" y1="28" x2="180" y2="164" stroke="var(--svg-line)" stroke-dasharray="4 4" stroke-width="1.5"/>
        <text x="180" y="21" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Ligne M (centre)</text>

        <!-- Stries Z -->
        <line x1="${28 + shift}" y1="30" x2="${28 + shift}" y2="164" stroke="var(--svg-ink)" stroke-width="4.5" class="svg-smooth"/>
        <line x1="${332 - shift}" y1="30" x2="${332 - shift}" y2="164" stroke="var(--svg-ink)" stroke-width="4.5" class="svg-smooth"/>
        <text x="${28 + shift}" y="22" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Strie Z</text>
        <text x="${332 - shift}" y="22" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Strie Z</text>

        <!-- Flèches de raccourcissement à l'étape 3 -->
        ${stepNum === 3 ? `
          <text x="86" y="44" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563eb" class="svg-pulse">→→ Glissement</text>
          <text x="274" y="44" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563eb" class="svg-pulse">Glissement ←←</text>
        ` : ''}

        <!-- Filaments fins d'actine -->
        <line x1="${28 + shift}" y1="62" x2="${146 + shift}" y2="62" stroke="#3b82f6" stroke-width="4.5" stroke-linecap="round" class="svg-smooth"/>
        <line x1="${214 - shift}" y1="62" x2="${332 - shift}" y2="62" stroke="#3b82f6" stroke-width="4.5" stroke-linecap="round" class="svg-smooth"/>
        <line x1="${28 + shift}" y1="138" x2="${146 + shift}" y2="138" stroke="#3b82f6" stroke-width="4.5" stroke-linecap="round" class="svg-smooth"/>
        <line x1="${214 - shift}" y1="138" x2="${332 - shift}" y2="138" stroke="#3b82f6" stroke-width="4.5" stroke-linecap="round" class="svg-smooth"/>
        <text x="${68 + shift}" y="55" text-anchor="middle" font-size="8" font-weight="bold" fill="#3b82f6">Actine</text>

        <!-- Ions Ca2+ (étapes 2 et 3) -->
        ${attached ? `
          <g class="svg-pulse">
            <circle cx="${115 + shift}" cy="54" r="5" fill="#f59e0b"/>
            <text x="${115 + shift}" y="45" text-anchor="middle" font-size="8" font-weight="bold" fill="#f59e0b">Ca²⁺</text>
            <circle cx="${245 - shift}" cy="54" r="5" fill="#f59e0b"/>
            <text x="${245 - shift}" y="45" text-anchor="middle" font-size="8" font-weight="bold" fill="#f59e0b">Ca²⁺</text>
          </g>
        ` : ''}

        <!-- Filament épais de myosine -->
        <rect x="102" y="92" width="156" height="16" rx="8" fill="#ef4444"/>
        <text x="180" y="103" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ffffff">Myosine</text>

        <!-- Têtes de myosine -->
        <line x1="128" y1="92" x2="${128 + headTipOffset}" y2="${attached ? 66 : 79}" stroke="#dc2626" stroke-width="4" stroke-linecap="round" class="svg-smooth"/>
        <circle cx="${128 + headTipOffset}" cy="${attached ? 66 : 79}" r="4.5" fill="#b91c1c"/>
        <line x1="232" y1="92" x2="${232 - headTipOffset}" y2="${attached ? 66 : 79}" stroke="#dc2626" stroke-width="4" stroke-linecap="round" class="svg-smooth"/>
        <circle cx="${232 - headTipOffset}" cy="${attached ? 66 : 79}" r="4.5" fill="#b91c1c"/>

        <line x1="128" y1="108" x2="${128 + headTipOffset}" y2="${attached ? 134 : 121}" stroke="#dc2626" stroke-width="4" stroke-linecap="round" class="svg-smooth"/>
        <circle cx="${128 + headTipOffset}" cy="${attached ? 134 : 121}" r="4.5" fill="#b91c1c"/>
        <line x1="232" y1="108" x2="${232 - headTipOffset}" y2="${attached ? 134 : 121}" stroke="#dc2626" stroke-width="4" stroke-linecap="round" class="svg-smooth"/>
        <circle cx="${232 - headTipOffset}" cy="${attached ? 134 : 121}" r="4.5" fill="#b91c1c"/>

        <!-- Étiquette moléculaire (ADP+Pi / ATP) -->
        ${stepNum === 3 ? `<text x="180" y="82" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#f59e0b" class="svg-float">↗ Libération ADP + Pi</text>` : ''}
        ${stepNum === 4 ? `<text x="180" y="82" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#10b981" class="svg-pulse">⚡ Fixation nouvel ATP → Détachement</text>` : ''}

        <!-- Bandeau état -->
        <rect x="65" y="180" width="230" height="28" rx="9" fill="var(--svg-card)" stroke="${stepNum === 4 ? '#10b981' : '#f59e0b'}" stroke-width="1.8"/>
        <text x="180" y="198" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">
          ${stepNum === 1 ? 'Repos : sites masqués (sans Ca²⁺)' : stepNum === 2 ? 'Ca²⁺ démasque actine → Attachement' : stepNum === 3 ? 'Pivotement → Sarcomère raccourci !' : 'Nouvel ATP → Détachement & réarmement'}
        </text>
      </svg>
    `;
  }

  if (animId === 'photosynthese') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Photosynthèse dans le chloroplaste">
        ${SVG_COPYRIGHT_META}
        <!-- Double membrane du chloroplaste -->
        <rect x="14" y="18" width="332" height="190" rx="44" fill="var(--svg-green-bg)" stroke="#16a34a" stroke-width="3"/>
        <rect x="20" y="24" width="320" height="178" rx="40" fill="none" stroke="#22c55e" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="180" y="13" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Chloroplaste (double membrane)</text>

        <!-- Rayons lumineux (étape 1) -->
        <g class="${stepNum === 1 ? 'svg-pulse' : ''}">
          <line x1="42" y1="22" x2="68" y2="56" stroke="#f59e0b" stroke-width="${stepNum === 1 ? '3.5' : '1.8'}" stroke-dasharray="4 2"/>
          <line x1="68" y1="22" x2="90" y2="56" stroke="#f59e0b" stroke-width="${stepNum === 1 ? '3.5' : '1.8'}" stroke-dasharray="4 2"/>
          <text x="34" y="42" font-size="9" font-weight="bold" fill="#f59e0b">☀ hν</text>
        </g>

        <!-- Thylakoïde (Phase photochimique) -->
        <rect x="36" y="56" width="122" height="104" rx="18"
              fill="${stepNum <= 3 ? '#15803d' : '#166534'}"
              stroke="${stepNum <= 3 ? '#4ade80' : '#22c55e'}" stroke-width="${stepNum <= 3 ? '2.5' : '1.5'}"/>
        <text x="97" y="72" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#ffffff">Thylakoïde (Phase claire)</text>

        <rect x="46" y="80" width="102" height="20" rx="6" fill="${stepNum === 1 ? '#f59e0b' : 'rgba(255,255,255,0.14)'}"/>
        <text x="97" y="93" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ffffff">1. Photons → Chl a</text>

        <rect x="46" y="105" width="102" height="20" rx="6" fill="${stepNum === 2 ? '#0284c7' : 'rgba(255,255,255,0.14)'}"/>
        <text x="97" y="118" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ffffff">2. 2 H₂O → O₂ + RH₂</text>

        <rect x="46" y="130" width="102" height="20" rx="6" fill="${stepNum === 3 ? '#e11d48' : 'rgba(255,255,255,0.14)'}"/>
        <text x="97" y="143" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ffffff">3. Gradient H⁺ → ATP</text>

        ${stepNum === 2 ? `<text x="97" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="#0ea5e9" class="svg-float">↑ O₂ libéré</text>` : ''}

        <!-- Navette ATP / RH2 -->
        <path d="M 160 104 L 204 104" stroke="${stepNum >= 3 ? '#f59e0b' : 'var(--svg-muted)'}" stroke-width="3.5" class="${stepNum >= 3 ? 'svg-flow' : ''}"/>
        <text x="182" y="94" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#f59e0b">ATP</text>
        <text x="182" y="119" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0ea5e9">RH₂</text>

        <!-- Cycle de Calvin (Stroma) -->
        <circle cx="264" cy="106" r="50" fill="var(--svg-card)" stroke="${stepNum === 4 ? '#eab308' : '#ca8a04'}" stroke-width="${stepNum === 4 ? '3.5' : '2'}" stroke-dasharray="7 4" class="${stepNum === 4 ? 'svg-spin' : ''}"/>
        <text x="264" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Cycle de Calvin</text>
        <text x="264" y="103" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#eab308">CO₂ + RubisCO</text>
        <text x="264" y="119" text-anchor="middle" font-size="9.5" font-weight="bold" fill="${stepNum === 4 ? '#10b981' : 'var(--svg-sub)'}">→ Glucose</text>
        <text x="264" y="133" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">(Stroma)</text>

        <text x="258" y="182" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Bilan : 18 ATP + 12 RH₂ → 1 C₆H₁₂O₆</text>
      </svg>
    `;
  }

  if (animId === 'wilson') {
    const labels = ["1. Rifting (Extension)", "2. Océanisation (Dorsale)", "3. Subduction (HP-BT)", "4. Collision & Ophiolites", "5. Érosion (Pénéplaine)"];
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Cycle de Wilson">
        ${SVG_COPYRIGHT_META}
        <rect x="70" y="10" width="220" height="24" rx="12" fill="var(--svg-card)" stroke="var(--svg-line)"/>
        <text x="180" y="26" text-anchor="middle" font-size="10.5" font-weight="bold" fill="var(--svg-ink)">${labels[stepNum - 1]}</text>

        ${stepNum === 1 ? `
          <rect x="20" y="150" width="320" height="45" fill="#7c2d12" opacity="0.25"/>
          <polygon points="24,95 135,95 118,150 24,150" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <polygon points="225,95 336,95 336,150 242,150" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <polygon points="135,112 225,112 212,150 148,150" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
          <text x="180" y="135" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#78350f">Blocs basculés + syn-rift</text>
          <path d="M 110 68 L 52 68" stroke="#ef4444" stroke-width="3.5" class="svg-flow"/>
          <path d="M 250 68 L 308 68" stroke="#ef4444" stroke-width="3.5" class="svg-flow"/>
          <text x="180" y="72" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#ef4444">← Extension continentale →</text>
          <text x="180" y="182" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Failles normales & amincissement de la croûte</text>
        ` : stepNum === 2 ? `
          <rect x="24" y="102" width="72" height="52" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <rect x="264" y="102" width="72" height="52" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <rect x="96" y="108" width="168" height="30" fill="#0ea5e9" opacity="0.35"/>
          <text x="180" y="123" text-anchor="middle" font-size="8" font-weight="bold" fill="#0284c7">Océan</text>
          <rect x="96" y="138" width="168" height="18" fill="#065f46" stroke="#10b981" stroke-width="1.5"/>
          <polygon points="162,156 180,115 198,156" fill="#ef4444" class="svg-pulse"/>
          <text x="180" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#ef4444">Dorsale : basalte + gabbro</text>
          <text x="60" y="92" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-sub)">Marge passive</text>
          <text x="300" y="92" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-sub)">Marge passive</text>
          <text x="180" y="182" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Expansion océanique symétrique</text>
        ` : stepNum === 3 ? `
          <rect x="24" y="92" width="112" height="42" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <text x="80" y="116" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#7c2d12">Croûte cont.</text>
          <polygon points="136,102 206,102 308,190 258,190" fill="#065f46" stroke="#10b981" stroke-width="1.5"/>
          <path d="M 162 110 L 274 180" stroke="#38bdf8" stroke-width="2.5" class="svg-flow"/>
          <circle cx="188" cy="112" r="7.5" fill="#22c55e" stroke="#fff" stroke-width="1.5"/>
          <text x="200" y="94" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#22c55e">1. Schiste vert</text>
          <circle cx="232" cy="142" r="7.5" fill="#3b82f6" stroke="#fff" stroke-width="1.5"/>
          <text x="292" y="138" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#3b82f6">2. Schiste bleu</text>
          <circle cx="272" cy="174" r="7.5" fill="#ef4444" stroke="#fff" stroke-width="1.5" class="svg-pulse"/>
          <text x="318" y="176" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">3. Éclogite</text>
          <text x="112" y="176" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Enfouissement HP-BT →</text>
        ` : stepNum === 4 ? `
          <polygon points="28,162 180,58 332,162" fill="#fed7aa" stroke="#9a3412" stroke-width="2.2"/>
          <path d="M 142 84 Q 180 42 218 84 Z" fill="#065f46" stroke="#10b981" stroke-width="2" class="svg-pulse"/>
          <text x="180" y="75" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">Ophiolites</text>
          <path d="M 48 118 L 96 118" stroke="#ef4444" stroke-width="3" class="svg-flow"/>
          <path d="M 312 118 L 264 118" stroke="#ef4444" stroke-width="3" class="svg-flow"/>
          <text x="180" y="185" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Collision : plis, failles inverses & ophiolites alpines</text>
        ` : `
          <path d="M 28 152 L 180 68 L 332 152" fill="none" stroke="var(--svg-muted)" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="180" y="96" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-muted)">Ancien relief montagneux</text>
          <path d="M 28 152 Q 180 124 332 152 L 332 182 L 28 182 Z" fill="var(--svg-soft)" stroke="var(--svg-sub)" stroke-width="2"/>
          <text x="180" y="168" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Chaîne érodée (ex. Massif central / Hercynien)</text>
        `}
      </svg>
    `;
  }

  if (animId === 'stress') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Réponse au stress aigu">
        ${SVG_COPYRIGHT_META}
        <!-- Système limbique / Hypothalamus -->
        <rect x="18" y="24" width="142" height="54" rx="12" fill="var(--svg-purple-bg)" stroke="${stepNum === 1 ? '#a855f7' : '#c084fc'}" stroke-width="${stepNum === 1 ? '3' : '1.5'}" class="${stepNum === 1 ? 'svg-pulse' : ''}"/>
        <text x="89" y="46" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Système limbique</text>
        <text x="89" y="62" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#a855f7">→ Hypothalamus (NPV)</text>

        <!-- Voie nerveuse rapide (Alarme) -->
        <path d="M 160 50 L 204 50" stroke="${stepNum === 2 ? '#ef4444' : 'var(--svg-line)'}" stroke-width="${stepNum === 2 ? '4' : '2'}" class="${stepNum === 2 ? 'svg-flow' : ''}"/>
        <rect x="206" y="24" width="136" height="54" rx="12" fill="var(--svg-rose-bg)" stroke="${stepNum === 2 ? '#ef4444' : '#fda4af'}" stroke-width="${stepNum === 2 ? '3' : '1.5'}" class="${stepNum === 2 ? 'svg-pulse' : ''}"/>
        <text x="274" y="45" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Médullosurrénale</text>
        <text x="274" y="60" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">⚡ Adrénaline (Alarme)</text>
        ${stepNum === 2 ? `<text x="274" y="92" text-anchor="middle" font-size="8" font-weight="bold" fill="#ef4444">FC ↑ • Respiration ↑ • Glucose ↑</text>` : ''}

        <!-- Voie hormonale lente (Résistance) -->
        <path d="M 118 78 L 210 132" stroke="${stepNum === 3 ? '#f59e0b' : 'var(--svg-line)'}" stroke-width="${stepNum === 3 ? '4' : '2'}" class="${stepNum === 3 ? 'svg-flow' : ''}"/>
        <rect x="148" y="92" width="84" height="20" rx="6" fill="var(--svg-card)" stroke="${stepNum === 3 ? '#f59e0b' : 'var(--svg-line)'}"/>
        <text x="190" y="105" text-anchor="middle" font-size="8.5" font-weight="bold" fill="${stepNum === 3 ? '#f59e0b' : 'var(--svg-sub)'}">CRH → ACTH</text>

        <rect x="206" y="132" width="136" height="54" rx="12" fill="var(--svg-amber-bg)" stroke="${stepNum === 3 ? '#f59e0b' : '#fcd34d'}" stroke-width="${stepNum === 3 ? '3' : '1.5'}" class="${stepNum === 3 ? 'svg-pulse' : ''}"/>
        <text x="274" y="153" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Corticosurrénale</text>
        <text x="274" y="168" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#f59e0b">Cortisol (Résistance)</text>

        <!-- Rétrocontrôle négatif (Résilience) -->
        <path d="M 206 164 L 84 164 L 84 82" fill="none" stroke="${stepNum === 4 ? '#10b981' : 'var(--svg-line)'}" stroke-width="${stepNum === 4 ? '4' : '2'}" class="${stepNum === 4 ? 'svg-flow' : ''}"/>
        <circle cx="84" cy="94" r="9" fill="${stepNum === 4 ? '#10b981' : 'var(--svg-line)'}"/>
        <text x="84" y="98" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">−</text>
        <text x="135" y="205" text-anchor="middle" font-size="9.5" font-weight="bold" fill="${stepNum === 4 ? '#10b981' : 'var(--svg-sub)'}">Rétrocontrôle négatif (Résilience)</text>
      </svg>
    `;
  }

  if (animId === 'endosymbiose') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Endosymbiose et transfert horizontal">
        ${SVG_COPYRIGHT_META}
        ${stepNum === 1 ? `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Cellule hôte ancestrale & bactérie libre</text>
          <ellipse cx="132" cy="118" rx="88" ry="64" fill="var(--svg-card)" stroke="#0d9488" stroke-width="3"/>
          <circle cx="110" cy="116" r="24" fill="var(--svg-indigo-bg)" stroke="#6366f1" stroke-width="2"/>
          <text x="110" y="120" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Noyau</text>
          <text x="132" y="168" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0d9488">Cellule eucaryote hôte</text>
          <g class="svg-float">
            <rect x="256" y="96" width="66" height="36" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
            <circle cx="289" cy="114" r="9" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="289" y="86" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#d97706">Bactérie aérobie</text>
            <text x="289" y="148" text-anchor="middle" font-size="7.5" font-weight="bold" fill="var(--svg-sub)">ADN circulaire</text>
          </g>
          <path d="M 250 114 L 226 114" stroke="#f59e0b" stroke-width="3" class="svg-flow"/>
        ` : stepNum === 2 ? `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Endocytose : formation d'une double membrane</text>
          <path d="M 220 90 C 215 55, 165 48, 120 52 C 62 58, 36 90, 40 124 C 44 162, 84 184, 142 182 C 185 180, 214 164, 220 142 C 188 142, 182 132, 182 116 C 182 100, 188 90, 220 90 Z"
                fill="var(--svg-card)" stroke="#0d9488" stroke-width="3"/>
          <circle cx="104" cy="116" r="22" fill="var(--svg-indigo-bg)" stroke="#6366f1" stroke-width="2"/>
          <text x="104" y="120" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Noyau</text>
          <g class="svg-pulse">
            <rect x="196" y="99" width="60" height="34" rx="17" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
            <circle cx="226" cy="116" r="8" fill="none" stroke="#dc2626" stroke-width="2"/>
          </g>
          <text x="278" y="88" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0d9488">Membrane hôte</text>
          <text x="278" y="100" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#d97706">+ Membrane bact.</text>
          <text x="180" y="205" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-sub)">La bactérie n'est pas digérée → symbiose intracellulaire</text>
        ` : stepNum === 3 ? `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Organite autonome : Mitochondrie / Chloroplaste</text>
          <ellipse cx="180" cy="114" rx="126" ry="66" fill="var(--svg-card)" stroke="#0d9488" stroke-width="2.5"/>
          <circle cx="110" cy="114" r="22" fill="var(--svg-indigo-bg)" stroke="#6366f1" stroke-width="2"/>
          <text x="110" y="118" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Noyau</text>
          <!-- Mitochondrie double membrane -->
          <rect x="168" y="72" width="96" height="42" rx="21" fill="none" stroke="#0d9488" stroke-width="2.5"/>
          <rect x="174" y="78" width="84" height="30" rx="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <circle cx="202" cy="93" r="7" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          <text x="234" y="96" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#92400e">ATP</text>
          <!-- Chloroplaste double membrane -->
          <rect x="168" y="122" width="96" height="38" rx="19" fill="none" stroke="#0d9488" stroke-width="2.5"/>
          <rect x="174" y="128" width="84" height="26" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <circle cx="202" cy="141" r="6" fill="none" stroke="#15803d" stroke-width="1.8"/>
          <text x="234" y="144" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#166534">O₂+Glc</text>
          <text x="180" y="202" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Preuves : double membrane, ADN circulaire, division autonome</text>
        ` : `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Transfert horizontal (Conjugaison bactérienne)</text>
          <!-- Bactérie donneuse -->
          <rect x="26" y="78" width="110" height="66" rx="33" fill="var(--svg-card)" stroke="#0d9488" stroke-width="2.8"/>
          <text x="81" y="68" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0d9488">Bactérie donneuse</text>
          <circle cx="62" cy="111" r="14" fill="none" stroke="var(--svg-sub)" stroke-width="2" stroke-dasharray="3 2"/>
          <circle cx="106" cy="111" r="10" fill="none" stroke="#ef4444" stroke-width="2.5" class="svg-pulse"/>
          <text x="106" y="135" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#ef4444">Plasmide</text>
          <!-- Pont / Pilus -->
          <line x1="136" y1="111" x2="224" y2="111" stroke="#ef4444" stroke-width="4" class="svg-flow"/>
          <text x="180" y="99" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">Copie plasmide →</text>
          <!-- Bactérie receveuse -->
          <rect x="224" y="78" width="110" height="66" rx="33" fill="var(--svg-card)" stroke="#3b82f6" stroke-width="2.8"/>
          <text x="279" y="68" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#3b82f6">Bactérie receveuse</text>
          <circle cx="296" cy="111" r="14" fill="none" stroke="var(--svg-sub)" stroke-width="2" stroke-dasharray="3 2"/>
          <circle cx="252" cy="111" r="10" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="4 2" class="svg-pulse"/>
          <text x="180" y="176" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Acquisition rapide d'un gène (ex. résistance antibiotique)</text>
          <text x="180" y="194" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Sans reproduction sexuée (aussi via virus : ex. syncytine)</text>
        `}
      </svg>
    `;
  }

  if (animId === 'isochrone') {
    const tilted = stepNum >= 3;
    const pts0 = [{ x: 112, y: 152, l: 'M1' }, { x: 192, y: 152, l: 'M2' }, { x: 278, y: 152, l: 'M3' }];
    const ptsT = [{ x: 98, y: 138, l: 'M1' }, { x: 168, y: 112, l: 'M2' }, { x: 242, y: 84, l: 'M3' }];
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Datation Rb/Sr droite isochrone">
        ${SVG_COPYRIGHT_META}
        <text x="180" y="18" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">
          ${stepNum === 1 ? 't = 0 : Fermeture du système (pente a = 0)' : stepNum === 2 ? 'Désintégration : ⁸⁷Rb diminue, ⁸⁷Sr augmente' : stepNum === 3 ? 'Temps t : basculement de la droite isochrone' : 'Calcul de l’âge absolu à partir de la pente a'}
        </text>

        <!-- Axes -->
        <line x1="56" y1="184" x2="328" y2="184" stroke="var(--svg-ink)" stroke-width="2"/>
        <line x1="56" y1="184" x2="56" y2="34" stroke="var(--svg-ink)" stroke-width="2"/>
        <text x="320" y="199" text-anchor="end" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">⁸⁷Rb / ⁸⁶Sr (père)</text>
        <text x="48" y="42" text-anchor="end" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">⁸⁷Sr</text>
        <text x="48" y="53" text-anchor="end" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">/⁸⁶Sr</text>

        <!-- Droite t = 0 -->
        <line x1="56" y1="152" x2="306" y2="152" stroke="${stepNum === 1 ? '#f59e0b' : 'var(--svg-line)'}" stroke-width="${stepNum === 1 ? '3' : '1.8'}" stroke-dasharray="${stepNum === 1 ? 'none' : '5 4'}"/>
        <text x="310" y="155" font-size="8" font-weight="bold" fill="var(--svg-sub)">t=0</text>
        <text x="49" y="155" text-anchor="end" font-size="7.5" font-weight="bold" fill="#f59e0b">Sr₀</text>

        <!-- Trajets de désintégration (étapes 2 et 3) -->
        ${stepNum >= 2 ? pts0.map((p, i) => `
          <line x1="${p.x}" y1="${p.y}" x2="${ptsT[i].x}" y2="${ptsT[i].y}" stroke="#3b82f6" stroke-width="2" class="${stepNum === 2 ? 'svg-flow' : ''}" stroke-dasharray="4 3"/>
        `).join('') : ''}

        <!-- Droite isochrone au temps t (étapes 3 et 4) -->
        ${tilted ? `
          <line x1="56" y1="152" x2="296" y2="63" stroke="#10b981" stroke-width="3.2"/>
          <text x="302" y="64" font-size="8.5" font-weight="bold" fill="#10b981">Isochrone (t)</text>
        ` : ''}

        <!-- Points minéraux -->
        ${(stepNum === 1 ? pts0 : ptsT).map((p, i) => `
          <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="${tilted ? '#10b981' : '#f59e0b'}" stroke="#fff" stroke-width="1.5" class="svg-smooth"/>
          <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-ink)">${p.l}</text>
        `).join('')}

        <!-- Triangle pente + Formule (étape 4) -->
        ${stepNum === 4 ? `
          <polygon points="168,112 242,112 242,84" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.5"/>
          <text x="206" y="124" text-anchor="middle" font-size="8" font-weight="bold" fill="#10b981">Δx</text>
          <text x="255" y="102" font-size="8" font-weight="bold" fill="#10b981">Δy</text>
          <rect x="68" y="34" width="166" height="44" rx="10" fill="var(--svg-card)" stroke="#10b981" stroke-width="2" class="svg-pulse"/>
          <text x="151" y="51" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Pente a = Δy / Δx</text>
          <text x="151" y="68" text-anchor="middle" font-size="10" font-weight="bold" fill="#10b981">t = ln(a + 1) / λ</text>
        ` : ''}
      </svg>
    `;
  }

  if (animId === 'auxine') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Auxine phototropisme et sèves">
        ${SVG_COPYRIGHT_META}
        ${stepNum <= 3 ? `
          <!-- Soleil à droite -->
          <circle cx="312" cy="48" r="18" fill="#f59e0b" class="${stepNum === 1 ? 'svg-pulse' : ''}"/>
          <g stroke="#f59e0b" stroke-width="2.2" class="${stepNum === 1 ? 'svg-flow' : ''}">
            <line x1="286" y1="54" x2="226" y2="74"/>
            <line x1="288" y1="68" x2="230" y2="92"/>
          </g>
          <text x="312" y="80" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#f59e0b">Lumière</text>
          <text x="72" y="80" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Face ombragée</text>

          <!-- Sol -->
          <rect x="28" y="182" width="304" height="22" rx="6" fill="#78350f" opacity="0.35"/>

          ${stepNum < 3 ? `
            <!-- Tige droite -->
            <rect x="148" y="58" width="44" height="124" rx="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <line x1="170" y1="62" x2="170" y2="182" stroke="#16a34a" stroke-dasharray="3 3"/>
            <text x="170" y="46" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#16a34a">Apex (Méristème)</text>
            ${stepNum === 2 ? `
              <!-- Auxine concentrée à gauche (côté sombre) -->
              <circle cx="158" cy="86" r="4.5" fill="#7c3aed" class="svg-pulse"/>
              <circle cx="158" cy="108" r="4.5" fill="#7c3aed" class="svg-pulse"/>
              <circle cx="158" cy="130" r="4.5" fill="#7c3aed" class="svg-pulse"/>
              <circle cx="158" cy="152" r="4.5" fill="#7c3aed" class="svg-pulse"/>
              <circle cx="182" cy="118" r="3" fill="#c4b5fd"/>
              <path d="M 180 74 C 166 76, 158 92, 158 156" fill="none" stroke="#7c3aed" stroke-width="2.5" class="svg-flow"/>
              <text x="86" y="122" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#7c3aed">Auxine ↑↑</text>
              <text x="86" y="135" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">(côté sombre)</text>
            ` : `
              <circle cx="170" cy="70" r="6" fill="#7c3aed" class="svg-pulse"/>
              <text x="90" y="114" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Synthèse d'auxine</text>
              <text x="90" y="127" text-anchor="middle" font-size="8" fill="var(--svg-sub)">à l'apex</text>
            `}
          ` : `
            <!-- Tige courbée vers la lumière (droite) -->
            <path d="M 148 182 C 146 122, 166 86, 224 64 C 242 58, 254 78, 236 90 C 200 108, 192 132, 192 182 Z"
                  fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
            <text x="90" y="116" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#7c3aed">Cellules longues</text>
            <text x="90" y="129" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">(élongation ++)</text>
            <text x="266" y="132" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#16a34a">Cellules courtes</text>
            <text x="266" y="145" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">→ Courbure vers ☀</text>
          `}
          <text x="180" y="218" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">
            ${stepNum === 1 ? '1. Perception de la lumière latérale' : stepNum === 2 ? '2. Accumulation asymétrique d’auxine côté sombre' : '3. Phototropisme positif vers la source lumineuse'}
          </text>
        ` : `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Circulation des sèves dans la plante</text>
          <!-- Feuilles en haut -->
          <ellipse cx="145" cy="54" rx="44" ry="18" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
          <ellipse cx="215" cy="54" rx="44" ry="18" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
          <text x="180" y="57" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ffffff">Feuilles (Stomates + Sucres)</text>
          <!-- Tige coupe -->
          <rect x="150" y="72" width="60" height="96" fill="var(--svg-card)" stroke="var(--svg-line)" stroke-width="2"/>
          <!-- Xylème (montant bleu) -->
          <line x1="168" y1="166" x2="168" y2="74" stroke="#0284c7" stroke-width="5" class="svg-flow"/>
          <text x="84" y="112" text-anchor="middle" font-size="9" font-weight="bold" fill="#0284c7">↑ Xylème (lignifié)</text>
          <text x="84" y="126" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Sève brute (H₂O + ions)</text>
          <text x="84" y="139" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">Aspiration foliaire</text>
          <!-- Phloème (descendant vert/ambre) -->
          <line x1="192" y1="74" x2="192" y2="166" stroke="#16a34a" stroke-width="5" class="svg-flow"/>
          <text x="280" y="112" text-anchor="middle" font-size="9" font-weight="bold" fill="#16a34a">↓ Phloème (vivant)</text>
          <text x="280" y="126" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Sève élaborée (sucres)</text>
          <text x="280" y="139" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">Vers racines/organes</text>
          <!-- Racines -->
          <path d="M 164 168 L 136 196 M 180 168 L 180 202 M 196 168 L 224 196" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
          <text x="180" y="216" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Poils absorbants (surface ×10) + Mycorhizes</text>
        `}
      </svg>
    `;
  }

  if (animId === 'repro_plante') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Reproduction des plantes et germination">
        ${SVG_COPYRIGHT_META}
        ${stepNum === 1 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Pollinisation croisée & Coévolution</text>
          <!-- Fleur stylisée -->
          <ellipse cx="144" cy="110" rx="34" ry="20" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
          <ellipse cx="216" cy="110" rx="34" ry="20" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
          <path d="M 162 150 Q 180 176 198 150 L 188 100 L 172 100 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <circle cx="180" cy="96" r="9" fill="#f59e0b"/>
          <text x="180" y="182" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#16a34a">Pistil (Stigmate → Ovaire)</text>
          <!-- Trajet pollinisateur -->
          <path d="M 52 56 Q 116 32 174 88" fill="none" stroke="#f59e0b" stroke-width="3" class="svg-flow"/>
          <circle cx="52" cy="56" r="10" fill="#fbbf24" stroke="#78350f" stroke-width="2" class="svg-float"/>
          <text x="64" y="40" font-size="8.5" font-weight="bold" fill="#d97706">Pollen (Abeille / Vent)</text>
          <text x="180" y="206" text-anchor="middle" font-size="8.5" fill="var(--svg-sub)">Nectar & anthocyanes attirent l’animal → fécondation croisée</text>
        ` : stepNum === 2 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Germination du tube pollinique → Fécondation</text>
          <!-- Coupe du pistil -->
          <path d="M 152 46 Q 180 34 208 46 L 194 98 C 224 116, 224 176, 180 184 C 136 176, 136 116, 166 98 Z"
                fill="var(--svg-green-bg)" stroke="#16a34a" stroke-width="2.5"/>
          <!-- Grain de pollen + tube -->
          <circle cx="180" cy="40" r="8" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
          <path d="M 180 48 L 180 136" stroke="#f59e0b" stroke-width="4" class="svg-flow"/>
          <!-- Ovule -->
          <ellipse cx="180" cy="148" rx="18" ry="14" fill="#fef3c7" stroke="#d97706" stroke-width="2" class="svg-pulse"/>
          <text x="180" y="151" text-anchor="middle" font-size="8" font-weight="bold" fill="#92400e">Ovule</text>
          <text x="276" y="92" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#f59e0b">Tube pollinique</text>
          <text x="276" y="106" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">(guide le gamète ♂)</text>
          <text x="86" y="148" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#16a34a">Ovaire</text>
          <text x="180" y="206" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Rencontre des gamètes sans déplacement de la plante</text>
        ` : stepNum === 3 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Ovaire → Fruit & Ovule → Graine (Dispersion)</text>
          <!-- Fruit charnu -->
          <circle cx="96" cy="112" r="36" fill="#fecdd3" stroke="#e11d48" stroke-width="2.5"/>
          <ellipse cx="96" cy="114" rx="12" ry="15" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <text x="96" y="117" text-anchor="middle" font-size="7" font-weight="bold" fill="#78350f">Graine</text>
          <text x="96" y="164" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#e11d48">Mutualisme (Oiseau)</text>
          <!-- Pissenlit / vent -->
          <g class="svg-float">
            <line x1="256" y1="86" x2="256" y2="128" stroke="var(--svg-ink)" stroke-width="2"/>
            <path d="M 234 78 Q 256 62 278 78" fill="none" stroke="var(--svg-sub)" stroke-width="2"/>
            <ellipse cx="256" cy="134" rx="6" ry="10" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
          </g>
          <path d="M 190 96 L 228 96" stroke="#0ea5e9" stroke-width="2.5" class="svg-flow"/>
          <text x="256" y="164" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0ea5e9">Vent (Pissenlit) / Eau</text>
          <text x="180" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Colonisation de nouveaux territoires par les graines</text>
        ` : `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Germination : Embryon → Amylase → Glucose</text>
          <ellipse cx="146" cy="116" rx="76" ry="52" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <!-- Réserves amidon -->
          <rect x="86" y="84" width="64" height="62" rx="12" fill="#fde68a" stroke="#b45309"/>
          <text x="118" y="108" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#78350f">Albumen</text>
          <text x="118" y="122" text-anchor="middle" font-size="8" fill="#92400e">(Amidon)</text>
          <!-- Embryon -->
          <ellipse cx="182" cy="120" rx="22" ry="28" fill="#dcfce7" stroke="#16a34a" stroke-width="2" class="svg-pulse"/>
          <text x="182" y="123" text-anchor="middle" font-size="8" font-weight="bold" fill="#166534">Embryon</text>
          <!-- Flux amylase -> glucose -->
          <path d="M 164 102 L 146 102" stroke="#7c3aed" stroke-width="2.5" class="svg-flow"/>
          <path d="M 146 132 L 164 132" stroke="#16a34a" stroke-width="2.5" class="svg-flow"/>
          <!-- Légende droite -->
          <rect x="234" y="64" width="112" height="106" rx="12" fill="var(--svg-card)" stroke="var(--svg-line)"/>
          <text x="290" y="84" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0284c7">1. Eau (+ Froid)</text>
          <text x="290" y="106" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#7c3aed">2. Signal → Amylase</text>
          <text x="290" y="128" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#d97706">3. Amidon → Glucose</text>
          <text x="290" y="150" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#16a34a">4. Croissance plantule</text>
          <text x="180" y="198" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">ECE Maïs : auréole claire au lugol autour de l’embryon</text>
        `}
      </svg>
    `;
  }

  if (animId === 'domestication') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Domestication des plantes et hybrides F1">
        ${SVG_COPYRIGHT_META}
        ${stepNum === 1 ? `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Population sauvage : forte diversité allélique</text>
          <rect x="40" y="42" width="280" height="114" rx="16" fill="var(--svg-card)" stroke="#16a34a" stroke-width="2"/>
          ${[
            [80,76,'#ef4444'],[116,96,'#3b82f6'],[154,72,'#10b981'],[192,102,'#f59e0b'],[230,74,'#8b5cf6'],[268,94,'#ec4899'],
            [92,126,'#14b8a6'],[136,130,'#eab308'],[176,128,'#6366f1'],[216,132,'#f97316'],[258,126,'#22c55e'],[290,74,'#0ea5e9']
          ].map(([cx,cy,c]) => `<circle cx="${cx}" cy="${cy}" r="10" fill="${c}" opacity="0.88"/>`).join('')}
          <text x="180" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Nombreux allèles différents (résistances, formes, goûts)</text>
          <text x="180" y="200" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Petits organes, amertume défensive, dispersion naturelle</text>
        ` : stepNum === 2 ? `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Syndrome de domestication (Sélection empirique)</text>
          <rect x="28" y="48" width="128" height="118" rx="14" fill="var(--svg-card)" stroke="var(--svg-line)"/>
          <text x="92" y="70" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-sub)">Plante sauvage</text>
          <polygon points="86,88 98,88 93,144" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
          <text x="92" y="158" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Fine, amère, disperse</text>

          <path d="M 160 106 L 198 106" stroke="#16a34a" stroke-width="3.5" class="svg-flow"/>
          <text x="179" y="96" text-anchor="middle" font-size="8" font-weight="bold" fill="#16a34a">Sélection</text>

          <rect x="204" y="48" width="128" height="118" rx="14" fill="var(--svg-amber-bg)" stroke="#f59e0b" stroke-width="2.2"/>
          <text x="268" y="70" text-anchor="middle" font-size="9" font-weight="bold" fill="#d97706">Variété cultivée</text>
          <polygon points="248,84 288,84 268,148" fill="#f97316" stroke="#c2410c" stroke-width="2" class="svg-pulse"/>
          <text x="268" y="158" text-anchor="middle" font-size="8" font-weight="bold" fill="#c2410c">Charnue, douce (carotte)</text>
          <text x="180" y="196" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Ex. : carotte orange, riz gluant (mutation amidon)</text>
        ` : stepNum === 3 ? `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Goulot d'étranglement génétique</text>
          <!-- Entonnoir -->
          <path d="M 38 56 L 146 92 L 214 92 L 322 68 L 322 152 L 214 128 L 146 128 L 38 164 Z"
                fill="var(--svg-card)" stroke="var(--svg-line)" stroke-width="2"/>
          <!-- Avant : multicolore -->
          <circle cx="64" cy="84" r="8" fill="#ef4444"/><circle cx="88" cy="110" r="8" fill="#3b82f6"/>
          <circle cx="64" cy="134" r="8" fill="#10b981"/><circle cx="110" cy="96" r="8" fill="#f59e0b"/>
          <circle cx="110" cy="128" r="8" fill="#8b5cf6"/>
          <!-- Goulot -->
          <circle cx="180" cy="110" r="9" fill="#f59e0b" class="svg-pulse"/>
          <!-- Après : homogène -->
          <circle cx="250" cy="94" r="8" fill="#f59e0b"/><circle cx="282" cy="110" r="8" fill="#f59e0b"/>
          <circle cx="250" cy="126" r="8" fill="#f59e0b"/><circle cx="302" cy="92" r="8" fill="#f59e0b"/>
          <circle cx="302" cy="128" r="8" fill="#f59e0b"/>
          <text x="180" y="186" text-anchor="middle" font-size="9" font-weight="bold" fill="#ef4444">Chute de la diversité génétique → vulnérabilité accrue</text>
          <text x="180" y="204" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Importance de conserver les espèces sauvages apparentées</text>
        ` : `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Croisement de lignées pures → Hybride F1</text>
          <rect x="28" y="48" width="122" height="58" rx="12" fill="var(--svg-card)" stroke="#3b82f6" stroke-width="2"/>
          <text x="89" y="70" text-anchor="middle" font-size="9" font-weight="bold" fill="#3b82f6">Lignée pure 1</text>
          <text x="89" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">(AA, bb) — Gros fruits</text>

          <text x="180" y="82" text-anchor="middle" font-size="16" font-weight="bold" fill="var(--svg-sub)">×</text>

          <rect x="210" y="48" width="122" height="58" rx="12" fill="var(--svg-card)" stroke="#10b981" stroke-width="2"/>
          <text x="271" y="70" text-anchor="middle" font-size="9" font-weight="bold" fill="#10b981">Lignée pure 2</text>
          <text x="271" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">(aa, BB) — Résistante</text>

          <path d="M 180 96 L 180 132" stroke="#f59e0b" stroke-width="3" class="svg-flow"/>

          <rect x="74" y="136" width="212" height="62" rx="14" fill="var(--svg-green-bg)" stroke="#16a34a" stroke-width="2.5" class="svg-pulse"/>
          <text x="180" y="158" text-anchor="middle" font-size="10" font-weight="bold" fill="#16a34a">100 % Hybrides F1 (Aa, Bb)</text>
          <text x="180" y="176" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Gros fruits + Résistants (Vigueur hybride)</text>
          <text x="180" y="191" text-anchor="middle" font-size="7.5" fill="var(--svg-sub)">Homogènes mais non stables à la génération F2</text>
        `}
      </svg>
    `;
  }

  if (animId === 'climat') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Climats passés δ18O et rétroactions">
        ${SVG_COPYRIGHT_META}
        ${stepNum === 1 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Paramètres orbitaux de Milankovitch</text>
          <ellipse cx="180" cy="112" rx="120" ry="52" fill="none" stroke="#0ea5e9" stroke-width="2.2" stroke-dasharray="6 4"/>
          <circle cx="144" cy="112" r="20" fill="#f59e0b" class="svg-pulse"/>
          <text x="144" y="116" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">Soleil</text>
          <g class="svg-float">
            <circle cx="294" cy="96" r="14" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
            <line x1="286" y1="78" x2="302" y2="114" stroke="#ef4444" stroke-width="2"/>
          </g>
          <text x="180" y="186" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Excentricité (100 ka) • Obliquité (43 ka) • Précession (23 ka)</text>
          <text x="180" y="204" text-anchor="middle" font-size="8" fill="var(--svg-sub)">Modulent l’insolation → déclenchent les cycles glaciaires</text>
        ` : stepNum === 2 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Thermomètre isotopique δ¹⁸O (Période froide)</text>
          <!-- Océan -->
          <rect x="24" y="132" width="166" height="58" rx="10" fill="#0284c7" opacity="0.28" stroke="#0284c7" stroke-width="2"/>
          <text x="107" y="154" text-anchor="middle" font-size="9" font-weight="bold" fill="#0284c7">Océan + Foraminifères</text>
          <text x="107" y="172" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Riche en ¹⁸O → δ¹⁸O ↑</text>
          <!-- Flèche évaporation -->
          <path d="M 106 130 C 110 66, 210 54, 266 96" fill="none" stroke="#38bdf8" stroke-width="3" class="svg-flow"/>
          <text x="184" y="58" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0ea5e9">Évaporation préférentielle de ¹⁶O (léger)</text>
          <!-- Calotte polaire -->
          <polygon points="212,190 278,94 340,190" fill="var(--svg-card)" stroke="#94a3b8" stroke-width="2.2"/>
          <text x="278" y="156" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Glace polaire</text>
          <text x="278" y="174" text-anchor="middle" font-size="9" font-weight="bold" fill="#3b82f6">Pauvre ¹⁸O → δ¹⁸O ↓</text>
          <text x="180" y="212" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-sub)">Attention : δ¹⁸O évolue en sens inverse glace vs foraminifères !</text>
        ` : stepNum === 3 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Boucle de rétroaction positive : Albédo</text>
          <rect x="98" y="36" width="164" height="34" rx="10" fill="var(--svg-indigo-bg)" stroke="#3b82f6" stroke-width="2"/>
          <text x="180" y="57" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Température ↓ (Refroidissement)</text>

          <path d="M 262 56 Q 312 108 262 152" fill="none" stroke="#0ea5e9" stroke-width="3.5" class="svg-flow"/>
          <text x="304" y="108" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#0ea5e9">Glaces ↑</text>

          <rect x="78" y="142" width="204" height="36" rx="10" fill="var(--svg-card)" stroke="#0ea5e9" stroke-width="2.2" class="svg-pulse"/>
          <text x="180" y="164" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Albédo ↑ (Réflexion solaire ↑)</text>

          <path d="M 98 156 Q 48 108 98 56" fill="none" stroke="#ef4444" stroke-width="3.5" class="svg-flow"/>
          <text x="54" y="108" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">Amplifie !</text>
          <text x="180" y="206" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Même boucle en sens inverse lors de la fonte des glaces</text>
        ` : `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Boucle de rétroaction positive : Solubilité du CO₂</text>
          <rect x="98" y="36" width="164" height="34" rx="10" fill="var(--svg-indigo-bg)" stroke="#0284c7" stroke-width="2"/>
          <text x="180" y="57" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Océan plus froid (T° ↓)</text>

          <path d="M 262 56 Q 314 108 262 152" fill="none" stroke="#10b981" stroke-width="3.5" class="svg-flow"/>
          <text x="300" y="104" text-anchor="middle" font-size="8" font-weight="bold" fill="#10b981">Dissout</text>
          <text x="300" y="116" text-anchor="middle" font-size="8" font-weight="bold" fill="#10b981">plus CO₂</text>

          <rect x="74" y="142" width="212" height="36" rx="10" fill="var(--svg-card)" stroke="#10b981" stroke-width="2.2" class="svg-pulse"/>
          <text x="180" y="164" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">CO₂ atmosphérique ↓ → Effet de serre ↓</text>

          <path d="M 98 156 Q 46 108 98 56" fill="none" stroke="#ef4444" stroke-width="3.5" class="svg-flow"/>
          <text x="54" y="108" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">Refroidit +</text>
          <text x="180" y="206" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Prouvé en ECE : eau chaude dégaze le CO₂, eau froide le dissout</text>
        `}
      </svg>
    `;
  }

  if (animId === 'sommation') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Sommation PPSE PPSI et commande volontaire">
        ${SVG_COPYRIGHT_META}
        ${stepNum === 1 ? `
          <text x="180" y="20" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Commande volontaire : Décussation bulbaire</text>
          <ellipse cx="145" cy="60" rx="46" ry="26" fill="var(--svg-indigo-bg)" stroke="#6366f1" stroke-width="2.2"/>
          <ellipse cx="215" cy="60" rx="46" ry="26" fill="var(--svg-card)" stroke="var(--svg-line)" stroke-width="1.8"/>
          <text x="138" y="62" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#6366f1">Cortex G</text>
          <text x="222" y="62" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Cortex D</text>
          <rect x="138" y="104" width="84" height="24" rx="10" fill="var(--svg-amber-bg)" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="180" y="119" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#d97706">Bulbe (Croisement)</text>
          <path d="M 142 74 C 142 106, 218 118, 224 166" fill="none" stroke="#6366f1" stroke-width="3.5" class="svg-flow"/>
          <rect x="190" y="166" width="110" height="28" rx="10" fill="var(--svg-rose-bg)" stroke="#ef4444" stroke-width="2"/>
          <text x="245" y="184" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">Muscle côté DROIT</text>
          <text x="180" y="212" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">AVC hémisphère gauche → paralysie controlatérale droite</text>
        ` : `
          <text x="180" y="19" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">
            ${stepNum === 2 ? 'Synapses PPSE (+) et PPSI (−) sur le motoneurone' : stepNum === 3 ? 'Intégration : Sommation spatiale & temporelle' : 'Seuil dépassé (−55 mV) → Train de PA (+30 mV)'}
          </text>
          <!-- Corps cellulaire motoneurone -->
          <polygon points="94,76 138,94 138,136 94,154 74,115" fill="var(--svg-indigo-bg)" stroke="#6366f1" stroke-width="2.5" class="${stepNum === 3 ? 'svg-pulse' : ''}"/>
          <text x="108" y="118" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-ink)">Σ</text>
          <!-- Entrées PPSE (+) et PPSI (-) -->
          <line x1="22" y1="74" x2="88" y2="86" stroke="#10b981" stroke-width="3.5" class="${stepNum >= 2 ? 'svg-flow' : ''}"/>
          <text x="48" y="68" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#10b981">PPSE (+)</text>
          <line x1="22" y1="115" x2="72" y2="115" stroke="#10b981" stroke-width="3.5" class="${stepNum >= 2 ? 'svg-flow' : ''}"/>
          <text x="44" y="108" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#10b981">PPSE (+)</text>
          <line x1="22" y1="156" x2="88" y2="144" stroke="#ef4444" stroke-width="3.5" class="${stepNum >= 2 ? 'svg-flow' : ''}"/>
          <text x="48" y="170" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#ef4444">PPSI (−)</text>

          <!-- Axone sortant -->
          <line x1="138" y1="115" x2="188" y2="115" stroke="${stepNum === 4 ? '#f59e0b' : 'var(--svg-line)'}" stroke-width="${stepNum === 4 ? '4' : '2.5'}" class="${stepNum === 4 ? 'svg-flow' : ''}"/>

          <!-- Oscilloscope potentiel de membrane -->
          <rect x="192" y="42" width="152" height="142" rx="12" fill="var(--svg-card)" stroke="var(--svg-line)" stroke-width="1.8"/>
          <line x1="202" y1="150" x2="334" y2="150" stroke="var(--svg-muted)" stroke-width="1"/>
          <text x="206" y="164" font-size="7.5" fill="var(--svg-sub)">−70 mV (repos)</text>
          <line x1="202" y1="114" x2="334" y2="114" stroke="#ef4444" stroke-dasharray="4 3" stroke-width="1.5"/>
          <text x="332" y="109" text-anchor="end" font-size="7.5" font-weight="bold" fill="#ef4444">Seuil −55 mV</text>

          ${stepNum === 2 ? `
            <path d="M 204 150 L 228 150 L 238 134 L 248 150 L 274 150 L 284 162 L 294 150 L 330 150" fill="none" stroke="#6366f1" stroke-width="2.5"/>
          ` : stepNum === 3 ? `
            <path d="M 204 150 L 222 150 L 236 132 L 248 136 L 264 118 L 284 128 L 304 116 L 330 150" fill="none" stroke="#10b981" stroke-width="2.8"/>
          ` : `
            <path d="M 204 150 L 222 150 L 232 114 L 240 56 L 248 158 L 258 150 L 268 114 L 276 56 L 284 158 L 294 150 L 304 114 L 312 56 L 320 158 L 332 150" fill="none" stroke="#f59e0b" stroke-width="2.8"/>
            <text x="276" y="53" text-anchor="middle" font-size="8" font-weight="bold" fill="#f59e0b">+30 mV (PA !)</text>
          `}
          <text x="180" y="206" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">
            ${stepNum === 4 ? 'Loi du tout ou rien : codage en fréquence de PA' : 'Intégration permanente dans le corps cellulaire du motoneurone'}
          </text>
        `}
      </svg>
    `;
  }

  if (animId === 'respiration') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Respiration cellulaire et fermentation lactique">
        ${SVG_COPYRIGHT_META}
        <text x="180" y="18" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">
          ${stepNum === 1 ? '1. Glycolyse dans le hyaloplasme (2 ATP)' : stepNum === 2 ? '2. Cycle de Krebs dans la matrice (CO₂ + R’H₂)' : stepNum === 3 ? '3. Chaîne respiratoire (O₂ → 36 ATP !)' : '4. Sans O₂ : Fermentation lactique (2 ATP)'}
        </text>

        <!-- Hyaloplasme (gauche) -->
        <rect x="16" y="30" width="116" height="162" rx="14" fill="var(--svg-card)" stroke="${stepNum === 1 || stepNum === 4 ? '#3b82f6' : 'var(--svg-line)'}" stroke-width="${stepNum === 1 || stepNum === 4 ? '2.5' : '1.5'}"/>
        <text x="74" y="47" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Hyaloplasme</text>
        <rect x="28" y="56" width="92" height="24" rx="8" fill="#dbeafe" stroke="#3b82f6"/>
        <text x="74" y="71" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#1e3a8a">Glucose (C₆)</text>
        <path d="M 74 80 L 74 104" stroke="#3b82f6" stroke-width="3" class="${stepNum === 1 ? 'svg-flow' : ''}"/>
        <rect x="28" y="106" width="92" height="24" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
        <text x="74" y="121" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#78350f">2 Pyruvates</text>
        <text x="74" y="146" text-anchor="middle" font-size="8" font-weight="bold" fill="#10b981">+ 2 ATP + 2 R’H₂</text>

        ${stepNum === 4 ? `
          <path d="M 74 150 L 74 166" stroke="#ef4444" stroke-width="3" class="svg-flow"/>
          <rect x="24" y="166" width="100" height="20" rx="6" fill="#ef4444" class="svg-pulse"/>
          <text x="74" y="179" text-anchor="middle" font-size="8" font-weight="bold" fill="#ffffff">Acide lactique</text>
        ` : ''}

        <!-- Mitochondrie (droite) -->
        <rect x="148" y="34" width="196" height="156" rx="34" fill="var(--svg-rose-bg)" stroke="${stepNum === 2 || stepNum === 3 ? '#e11d48' : '#fda4af'}" stroke-width="${stepNum === 2 || stepNum === 3 ? '3' : '1.8'}"/>
        <rect x="156" y="42" width="180" height="140" rx="28" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="246" y="57" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#e11d48">Mitochondrie (Aérobie)</text>

        <!-- Flèche pyruvate -> mitochondrie -->
        <path d="M 120 118 L 166 118" stroke="${stepNum === 2 ? '#f59e0b' : 'var(--svg-line)'}" stroke-width="3" class="${stepNum === 2 ? 'svg-flow' : ''}"/>

        <!-- Cycle de Krebs -->
        <circle cx="204" cy="118" r="32" fill="var(--svg-card)" stroke="${stepNum === 2 ? '#f59e0b' : '#cbd5e1'}" stroke-width="${stepNum === 2 ? '2.8' : '1.5'}" stroke-dasharray="6 3" class="${stepNum === 2 ? 'svg-spin' : ''}"/>
        <text x="204" y="114" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Cycle de</text>
        <text x="204" y="126" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#f59e0b">Krebs</text>
        <text x="204" y="164" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-sub)">→ 6 CO₂ + R’H₂</text>

        <!-- Chaîne respiratoire -->
        <path d="M 236 118 L 264 118" stroke="${stepNum === 3 ? '#10b981' : 'var(--svg-line)'}" stroke-width="3" class="${stepNum === 3 ? 'svg-flow' : ''}"/>
        <rect x="266" y="76" width="62" height="86" rx="12" fill="${stepNum === 3 ? '#10b981' : 'var(--svg-card)'}" stroke="#10b981" stroke-width="2" class="${stepNum === 3 ? 'svg-pulse' : ''}"/>
        <text x="297" y="96" text-anchor="middle" font-size="8" font-weight="bold" fill="${stepNum === 3 ? '#fff' : 'var(--svg-ink)'}">Chaîne</text>
        <text x="297" y="108" text-anchor="middle" font-size="8" font-weight="bold" fill="${stepNum === 3 ? '#fff' : 'var(--svg-ink)'}">resp.</text>
        <text x="297" y="126" text-anchor="middle" font-size="8" font-weight="bold" fill="${stepNum === 3 ? '#fef08a' : '#0284c7'}">O₂ → H₂O</text>
        <text x="297" y="146" text-anchor="middle" font-size="9.5" font-weight="bold" fill="${stepNum === 3 ? '#fff' : '#10b981'}">36 ATP</text>

        <text x="180" y="212" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">
          ${stepNum === 4 ? 'Fermentation : rapide mais rendement < 2 % (2 ATP vs 36 ATP)' : 'Respiration aérobie : rendement ~36 % (fibres I endurance)'}
        </text>
      </svg>
    `;
  }

  if (animId === 'glycemie') {
    return `
      <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Régulation de la glycémie">
        ${SVG_COPYRIGHT_META}
        ${stepNum <= 3 ? `
          <text x="180" y="19" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">
            ${stepNum === 1 ? 'Consigne : Glycémie stable autour de 1 g/L' : stepNum === 2 ? 'Repas → Hyperglycémie → Insuline (hypoglycémiante)' : 'Jeûne / Effort → Hypoglycémie → Glucagon (Foie seul)'}
          </text>

          <!-- Pancréas -->
          <rect x="112" y="34" width="136" height="44" rx="14" fill="var(--svg-amber-bg)" stroke="#f59e0b" stroke-width="2.2" class="${stepNum === 1 ? 'svg-pulse' : ''}"/>
          <text x="180" y="53" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">Pancréas endocrine</text>
          <text x="180" y="68" text-anchor="middle" font-size="8" font-weight="bold" fill="#d97706">Îlots de Langerhans (β & α)</text>

          <!-- Voie gauche : Insuline -->
          <path d="M 140 78 L 88 122" stroke="${stepNum === 2 ? '#10b981' : 'var(--svg-line)'}" stroke-width="${stepNum === 2 ? '4' : '2'}" class="${stepNum === 2 ? 'svg-flow' : ''}"/>
          <text x="72" y="102" text-anchor="middle" font-size="8.5" font-weight="bold" fill="${stepNum === 2 ? '#10b981' : 'var(--svg-sub)'}">Cellules β → Insuline</text>
          <rect x="20" y="124" width="144" height="62" rx="12" fill="var(--svg-green-bg)" stroke="${stepNum === 2 ? '#10b981' : 'var(--svg-line)'}" stroke-width="${stepNum === 2 ? '2.8' : '1.5'}" class="${stepNum === 2 ? 'svg-pulse' : ''}"/>
          <text x="92" y="143" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Foie, Muscles, Adipocytes</text>
          <text x="92" y="159" text-anchor="middle" font-size="8" fill="#10b981">Canaux GLUT → Stockage</text>
          <text x="92" y="174" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#16a34a">Glycogénogenèse (Glycémie ↓)</text>

          <!-- Voie droite : Glucagon -->
          <path d="M 220 78 L 272 122" stroke="${stepNum === 3 ? '#ef4444' : 'var(--svg-line)'}" stroke-width="${stepNum === 3 ? '4' : '2'}" class="${stepNum === 3 ? 'svg-flow' : ''}"/>
          <text x="288" y="102" text-anchor="middle" font-size="8.5" font-weight="bold" fill="${stepNum === 3 ? '#ef4444' : 'var(--svg-sub)'}">Cellules α → Glucagon</text>
          <rect x="196" y="124" width="144" height="62" rx="12" fill="var(--svg-rose-bg)" stroke="${stepNum === 3 ? '#ef4444' : 'var(--svg-line)'}" stroke-width="${stepNum === 3 ? '2.8' : '1.5'}" class="${stepNum === 3 ? 'svg-pulse' : ''}"/>
          <text x="268" y="143" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">FOIE UNIQUEMENT</text>
          <text x="268" y="159" text-anchor="middle" font-size="8" fill="#ef4444">Glycogénolyse → Glucose sang</text>
          <text x="268" y="174" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#dc2626">Libération (Glycémie ↑)</text>

          <text x="180" y="208" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Expérience du foie lavé (Claude Bernard) : seul le foie libère du glucose</text>
        ` : `
          <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Comparaison Diabète Type 1 vs Type 2</text>
          <rect x="20" y="42" width="152" height="142" rx="14" fill="var(--svg-rose-bg)" stroke="#ef4444" stroke-width="2.2"/>
          <text x="96" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#ef4444">Diabète Type 1</text>
          <text x="96" y="86" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Destruction auto-immune</text>
          <text x="96" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-sub)">des cellules β du pancréas</text>
          <rect x="36" y="118" width="120" height="24" rx="8" fill="#ef4444"/>
          <text x="96" y="133" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">Absence d’insuline</text>
          <text x="96" y="166" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-ink)">Traitement : Insuline</text>

          <rect x="188" y="42" width="152" height="142" rx="14" fill="var(--svg-amber-bg)" stroke="#f59e0b" stroke-width="2.2"/>
          <text x="264" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#d97706">Diabète Type 2</text>
          <text x="264" y="86" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-ink)">Insuline présente</text>
          <text x="264" y="102" text-anchor="middle" font-size="8.5" fill="var(--svg-sub)">mais récepteurs peu sensibles</text>
          <rect x="204" y="118" width="120" height="24" rx="8" fill="#f59e0b"/>
          <text x="264" y="133" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">Insulinorésistance</text>
          <text x="264" y="166" text-anchor="middle" font-size="8" font-weight="bold" fill="var(--svg-ink)">Hygiène de vie + suivi</text>

          <text x="180" y="208" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Point commun : hyperglycémie chronique (> 1,26 g/L à jeun)</text>
        `}
      </svg>
    `;
  }

  // Méiose et brassages génétiques (avec suivi visible des allèles A/a et B/b)
  return `
    <svg viewBox="0 0 360 225" class="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 svg-stage" role="img" aria-label="Méiose et brassages génétiques">
      ${SVG_COPYRIGHT_META}
      ${stepNum === 1 ? `
        <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Prophase I : Chiasma & Crossing-over</text>
        <g stroke-width="5.5" stroke-linecap="round" fill="none">
          <path d="M 128 48 L 128 164" stroke="#3b82f6"/>
          <path d="M 152 48 C 152 96, 208 112, 208 164" stroke="#3b82f6"/>
          <path d="M 208 48 C 208 96, 152 112, 152 164" stroke="#ef4444"/>
          <path d="M 232 48 L 232 164" stroke="#ef4444"/>
        </g>
        <circle cx="180" cy="105" r="16" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 3" class="svg-pulse"/>
        <text x="180" y="109" text-anchor="middle" font-size="8" font-weight="bold" fill="#f59e0b">Chiasma</text>
        <!-- Allèles -->
        <text x="115" y="64" font-size="10" font-weight="bold" fill="#3b82f6">A</text>
        <text x="115" y="154" font-size="10" font-weight="bold" fill="#3b82f6">B</text>
        <text x="142" y="64" font-size="10" font-weight="bold" fill="#3b82f6">A</text>
        <text x="215" y="154" font-size="10" font-weight="bold" fill="#3b82f6">B</text>
        <text x="215" y="64" font-size="10" font-weight="bold" fill="#ef4444">a</text>
        <text x="142" y="154" font-size="10" font-weight="bold" fill="#ef4444">b</text>
        <text x="242" y="64" font-size="10" font-weight="bold" fill="#ef4444">a</text>
        <text x="242" y="154" font-size="10" font-weight="bold" fill="#ef4444">b</text>
        <text x="180" y="198" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-sub)">Échange de chromatides → combinaisons Ab et aB (brassage intra)</text>
      ` : stepNum === 2 ? `
        <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Métaphase I : Alignement aléatoire</text>
        <line x1="48" y1="112" x2="312" y2="112" stroke="var(--svg-muted)" stroke-dasharray="5 4" stroke-width="1.5"/>
        <text x="316" y="115" font-size="7.5" font-weight="bold" fill="var(--svg-sub)">Équateur</text>
        <!-- Paire 1 -->
        <line x1="116" y1="68" x2="116" y2="104" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="126" y1="68" x2="126" y2="86" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="126" y1="88" x2="126" y2="104" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="116" y1="120" x2="116" y2="156" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="126" y1="120" x2="126" y2="138" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="126" y1="140" x2="126" y2="156" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Paire 2 -->
        <line x1="232" y1="68" x2="232" y2="104" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="242" y1="68" x2="242" y2="104" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="232" y1="120" x2="232" y2="156" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="242" y1="120" x2="242" y2="156" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
        <text x="121" y="56" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Paire 1</text>
        <text x="237" y="56" text-anchor="middle" font-size="8.5" font-weight="bold" fill="var(--svg-sub)">Paire 2</text>
        <text x="180" y="198" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-sub)">Orientation indépendante de chaque paire de part et d'autre</text>
      ` : stepNum === 3 ? `
        <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Anaphase I : Disjonction indépendante</text>
        <!-- Pôle haut -->
        <g class="svg-float">
          <line x1="116" y1="38" x2="116" y2="74" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="126" y1="38" x2="126" y2="56" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="126" y1="58" x2="126" y2="74" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="232" y1="38" x2="232" y2="74" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="242" y1="38" x2="242" y2="74" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
        </g>
        <text x="180" y="114" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#10b981" class="svg-pulse">↑ Brassage interchromosomique ↓</text>
        <!-- Pôle bas -->
        <line x1="116" y1="142" x2="116" y2="178" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="126" y1="142" x2="126" y2="160" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="126" y1="162" x2="126" y2="178" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="232" y1="142" x2="232" y2="178" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="242" y1="142" x2="242" y2="178" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
        <text x="180" y="206" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-sub)">Séparation aléatoire des homologues vers les 2 pôles</text>
      ` : `
        <text x="180" y="26" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--svg-ink)">Fin de Méiose II : 4 gamètes haploïdes (n)</text>
        <circle cx="58" cy="108" r="32" fill="var(--svg-card)" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="58" y="102" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Gamète 1</text>
        <text x="58" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#3b82f6">(A, B)</text>

        <circle cx="140" cy="108" r="32" fill="var(--svg-card)" stroke="#8b5cf6" stroke-width="2.5"/>
        <text x="140" y="102" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Gamète 2</text>
        <text x="140" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#8b5cf6">(A, b) ★</text>

        <circle cx="220" cy="108" r="32" fill="var(--svg-card)" stroke="#f59e0b" stroke-width="2.5"/>
        <text x="220" y="102" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Gamète 3</text>
        <text x="220" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#f59e0b">(a, B) ★</text>

        <circle cx="302" cy="108" r="32" fill="var(--svg-card)" stroke="#ef4444" stroke-width="2.5"/>
        <text x="302" y="102" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--svg-ink)">Gamète 4</text>
        <text x="302" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#ef4444">(a, b)</text>

        <text x="180" y="180" text-anchor="middle" font-size="9.5" font-weight="bold" fill="var(--svg-ink)">★ Gamètes recombinés + brassage interchromosomique</text>
        <text x="180" y="198" text-anchor="middle" font-size="8.5" fill="var(--svg-sub)">Diversité génétique immense avant fécondation</text>
      `}
    </svg>
  `;
}
