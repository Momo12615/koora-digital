# Koora Digital : site web

Site vitrine de l'agence Koora Digital (Conakry), construit avec Next.js (App Router), TypeScript, Tailwind CSS 4, GSAP et three.js.

## Commandes

```bash
pnpm install
pnpm dev      # développement, http://localhost:4001
pnpm build    # version de production
pnpm start    # sert la version de production
pnpm lint
pnpm typecheck
pnpm db:setup # prépare la base (tables et contenus de départ), sans rien écraser
pnpm db:compte "Prénom Nom" nom@exemple.com  # crée un compte ou renouvelle son mot de passe
```

Variables attendues dans `.env` : `DATABASE_URL`, `DATABASE_URL_DIRECT`, `BACKBLAZE_keyID`,
`BACKBLAZE_applicationKey` et `BACKBLAZE_BUCKET_NAME`. `pnpm build` lit la base.

## Back-office

`/admin` permet de modifier les contenus, les coordonnées et de suivre les demandes. Chaque enregistrement
met à jour les pages du site. Pour ajouter un champ : `src/admin/schema.ts` et `src/data/types.ts`.

Depuis le site, on l'ouvre avec Alt + K, ou par un appui prolongé sur le logo au téléphone.

Les textes de la page Présentation sont dans la table `site_pages` ; ses valeurs et l'équipe sont des contenus.

Chaque formation a une page d'inscription à partager, `/inscription/<slug>`. Le lien et la liste des inscrits
(table `registrations`) sont dans la formation, côté `/admin`. Après une mise à jour du code, relancer
`pnpm db:setup` : il ajoute les tables manquantes sans toucher aux contenus.

Les clients écrivent leur avis sur `/avis` (table `reviews`). Il arrive dans « Avis reçus » ; le publier crée un
témoignage, affiché sur la page d'accueil.

## Référencement

`src/data/seo.ts` contient l'adresse du site (à changer si le nom de domaine change). `/sitemap.xml` et `/robots.txt`
sont produits par `src/app/sitemap.ts` et `src/app/robots.ts` ; la fiche de l'agence lue par Google et les IA, par
`src/components/seo/AgencyData.tsx`.

## Organisation

| Dossier | Contenu |
|---|---|
| `src/app` | Une page par dossier, mise en page commune et styles globaux |
| `src/components` | Composants d'interface, sections et formulaires |
| `src/animations` | Entrées et sorties des blocs, transition entre les pages (GSAP) |
| `src/three` | Scènes 3D, chargées à la demande |
| `src/data` | Types des contenus, icônes et listes de choix |
| `src/server` | Base PostgreSQL (Neon), comptes et images (Backblaze) |
| `src/admin` | Écrans, formulaires et actions du back-office |
| `scripts` | Préparation de la base et création de comptes |

## Ajouter un bloc animé

```jsx
import { Block } from '@/animations/Block';

<Block effect="up">Contenu</Block>
```

Effets disponibles : `up`, `left`, `right`, `scale`, `card`, `line`, `words`.

Les formulaires sont enregistrés dans le back-office et envoyés par email avec FormSubmit.
