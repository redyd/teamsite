# Direction Artistique (DA) — Design System Chantier

Tokens et styles industriels initialisés dans `src/app/layout.tsx` et `src/app/globals.css`.

## 1. Typographie (Orientée chantier & haute lisibilité)

Chargée via `next/font/google` dans `src/app/layout.tsx` (`latin` + `latin-ext` pour FR, NL, PL, RO) :

- **Display & Titres (`font-display`)** : **Barlow Condensed** (`600`, `700`, `800`) — condensée industrielle inspirée de la signalétique routière et de chantier, majuscules compactes, interlignage tendu (`0.92` à `1.04`).
- **Interface & Corps (`font-sans`)** : **Barlow** (`400`, `500`, `600`, `700`) — grotesque géométrique robuste, corps agrandi (`17px` par défaut, `19px–21px` en chapeau) pour la lecture sur mobile en extérieur.
- **Monospace (`font-mono`)** : **IBM Plex Mono** (`500`, `600`) — repères de zones, horaires, codes et statuts hors ligne.

### Échelles utilitaires (`globals.css`)
- `.display-hero` : `clamp(3.75rem, 9.2vw, 7.25rem)`, `800`, uppercase, `leading: 0.92`
- `.display-section` : `clamp(2.75rem, 5.4vw, 4.35rem)`, `800`, uppercase, `leading: 0.96`
- `.display-card` : `clamp(1.75rem, 2.6vw, 2.25rem)`, `700`, uppercase, `leading: 1.04`
- `.eyebrow` / `.eyebrow-tag` : `13px`, monospace, uppercase, `tracking: 0.12em–0.14em` (version `.eyebrow-tag` sur fond `#F5CB5C`, encre `#242423`)
- `.metric-value` : `clamp(3.75rem, 6.4vw, 5.25rem)`, `800`, `tabular-nums`

## 2. Palette de couleurs (Vintage / Noir / Jaune / Gris)

### Fond clair (Craie & Gris béton)
| Classe Tailwind | Variable CSS | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `bg-background` | `--background` | `#E8EDDF` | Fond principal des sections claires |
| `bg-surface` | `--surface` | `#CFDBD5` | Sections secondaires et cartes sur fond clair |
| `bg-surface-hover` | `--surface-hover` | `#C2D1CA` | Survol des surfaces claires |
| `text-foreground` | `--foreground` | `#242423` | Encre principale |
| `text-muted` | `--muted` | `#454845` | Descriptions et légendes |
| `border-border` | `--border` | `#B6C3BC` | Séparateurs structurants |

### Fond sombre (Asphalte & Acier)
| Classe Tailwind | Variable CSS | Valeur | Usage |
| :--- | :--- | :--- | :--- |
| `bg-obsidian` | `--obsidian` | `#242423` | Hero, footer, carte ONSS, barres d'en-tête |
| `bg-obsidian-surface` / `bg-steel` | `--obsidian-surface` / `--steel` | `#333533` | Panneau hors ligne (`.card-steel`) et surfaces sombres |
| `border-obsidian-border` | `--obsidian-border` | `rgba(232,237,223,0.18)` | Dividers sur fond sombre |
| `text-ivory` | `--ivory` | `#E8EDDF` | Texte principal sur sombre |
| `text-ivory-muted` | `--ivory-muted` | `#CFDBD5` | Texte secondaire sur sombre |

### Jaune chantier (Haute visibilité)
| Classe Tailwind | Variable CSS | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `bg-accent` / `text-accent` | `--accent` | `#F5CB5C` | CTA primaires (`btn-primary`, encre `#242423`), badges `.eyebrow-tag`, filets supérieurs, emphase sur sombre |
| `bg-accent-hover` | `--accent-hover` | `#E5B73F` | Survol CTA |
| `text-accent-text` | `--accent-text` | `#7A5800` | Accent texte accessible sur fond clair |

## 3. Règles UI chantier
- **Contrastes AAA sur jaune** : sur `#F5CB5C`, le texte est toujours en `#242423` (jamais blanc).
- **Boutons tactiles larges** : coins droits industriels (`6px`), typographie `Barlow Condensed` `19px` uppercase, zones de clic généreuses pensées pour une utilisation sur le terrain.
- **Zéro ombre floue SaaS** : bordures franches (`2px`), filets supérieurs jaune/gris (`5px`), ombre décalée nette (`6px 6px 0 #242423`) sur la carte de consigne ouvrier et grain béton subtil (`.surface-grain`).
