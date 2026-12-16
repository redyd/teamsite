# Direction Artistique (DA) — Design System

Tokens et styles éditoriaux initialisés dans `src/app/layout.tsx` et `src/app/globals.css`.

## 1. Typographie

Chargée via `next/font/google` dans `src/app/layout.tsx` :

- **Display & Titres (`font-serif`)** : **Instrument Serif** (`400`, normal + italique) — serif éditoriale sculptée, tracking serré (`-0.015em` à `-0.02em`), interlignage court (`0.98` à `1.15`).
- **Interface & Corps (`font-sans`)** : **DM Sans** (police variable avec axe `opsz` optique) — géométrique-grotesque suisse chaleureuse, chiffres tabulaires (`tabular-nums`) pour les métriques.
- **Monospace (`font-mono`)** : **IBM Plex Mono** (`400`, `500`).

### Échelles utilitaires (`globals.css`)
- `.display-hero` : `clamp(3.25rem, 6.2vw, 5.25rem)`, `leading: 0.98`
- `.display-section` : `clamp(2.35rem, 4.2vw, 3.5rem)`, `leading: 1.04`
- `.display-card` : `1.625rem`, `leading: 1.15`
- `.lead-editorial` : `clamp(1.375rem, 2.3vw, 1.875rem)`, `leading: 1.32`
- `.eyebrow` : `11px`, uppercase, `tracking: 0.14em`, `font-semibold`
- `.metric-value` : `clamp(2.75rem, 4.5vw, 3.75rem)`, `tabular-nums`

## 2. Palette de couleurs

### Fond clair (Albâtre & pierre chaude)
| Classe Tailwind | Variable CSS | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `bg-background` | `--background` | `#F5F3EC` | Fond principal des sections claires |
| `bg-surface` | `--surface` | `#ECE9E0` | Cartes sans bordure lourde sur fond clair |
| `bg-surface-hover` | `--surface-hover` | `#E4E0D5` | Survol subtil des cartes |
| `text-foreground` | `--foreground` | `#121412` | Encre principale |
| `text-muted` | `--muted` | `#616560` | Descriptions et légendes |
| `border-border` | `--border` | `#E1DDD2` | Séparateurs fins |

### Fond sombre (Obsidienne)
| Classe Tailwind | Variable CSS | Valeur | Usage |
| :--- | :--- | :--- | :--- |
| `bg-obsidian` | `--obsidian` | `#0A0D0B` | Hero, sections métriques, badges icônes |
| `bg-obsidian-surface` | `--obsidian-surface` | `#131815` | Surfaces élevées sombres |
| `border-obsidian-border` | `--obsidian-border` | `rgba(245,243,236,0.11)` | Dividers verticaux/horizontaux |
| `text-ivory` | `--ivory` | `#F5F3EC` | Texte principal sur sombre |
| `text-ivory-muted` | `--ivory-muted` | `#989E98` | Texte secondaire sur sombre |

### Verts de marque (Émeraude & Forêt)
| Classe Tailwind | Variable CSS | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `bg-accent` | `--accent` | `#33AA54` | CTA primaires (`btn-primary`) |
| `bg-accent-hover` | `--accent-hover` | `#2A9648` | Survol CTA |
| `text-accent-bright` | `--accent-bright` | `#3FBC62` | Italique d'emphase, chiffres et eyebrows sur sombre |
| `text-accent-text` | `--accent-text` | `#227F3D` | Eyebrows accessibles sur fond clair |
| `card-forest` | `--forest` / `--forest-deep` | `#125B2E` → `#0C4522` | Carte mise en avant avec grain subtil |

## 3. Règles UI anti-cliché
- **Zéro blob néon flou** : les fonds sombres et verts forêt utilisent un grain papier subtil (`.surface-grain`) et des lignes fines (`1.1px`).
- **Séparation tonale plutôt que bordures lourdes** : les cartes `.card-surface` reposent sur le contraste `#ECE9E0` / `#F5F3EC`.
- **Illustrations filaires `1.1px`**, boutons pilules compacts (`13px`), séparateurs verticaux fins sur les métriques.
