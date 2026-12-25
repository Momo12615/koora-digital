# Shadows

Les ombres sont des éléments subtils mais puissants du Design System de Koora Digital, utilisées pour créer une perception de profondeur, établir une hiérarchie visuelle et guider l'œil de l'utilisateur. Elles aident à distinguer les éléments interactifs et à donner une sensation de relief aux composants de l'interface.

## Principes des Ombres

*   **Subtilité** : Les ombres doivent être discrètes et ne pas distraire du contenu principal. Elles sont conçues pour ajouter de la profondeur sans être envahissantes.
*   **Cohérence** : L'utilisation des ombres doit être uniforme sur toutes les plateformes et tous les composants pour maintenir une identité visuelle unifiée.
*   **Hiérarchie** : Des ombres plus prononcées peuvent être utilisées pour les éléments qui nécessitent une plus grande attention ou qui sont au premier plan (par exemple, les modales, les cartes en état de survol).
*   **Lisibilité** : Les ombres ne doivent jamais compromettre la lisibilité du texte ou la clarté des icônes.

## Palette d'Ombres

Nous avons défini une série d'ombres standardisées, chacune adaptée à un niveau de profondeur ou d'importance spécifique. Ces ombres sont basées sur des valeurs CSS `box-shadow` pour une implémentation facile.

| Nom de l'Ombre | Valeur CSS `box-shadow`        | Usage Principal                                      |
| :------------- | :----------------------------- | :--------------------------------------------------- |
| `shadow-sm`    | `0 4px 12px rgba(0,0,0,.08)`   | Petits éléments, cartes de base, champs de formulaire |
| `shadow-md`    | `0 8px 24px rgba(0,0,0,.12)`   | Cartes interactives, menus déroulants, tooltips      |
| `shadow-lg`    | `0 20px 50px rgba(0,0,0,.20)`  | Modales, pop-ups, éléments flottants importants      |

## Règles d'Utilisation

*   **Application** : Les ombres doivent être appliquées aux composants qui nécessitent une élévation visuelle ou une distinction par rapport à l'arrière-plan.
*   **Interactivité** : Pour les éléments interactifs (boutons, cartes), les ombres peuvent être utilisées pour indiquer les états de survol (`hover`) ou de focus (`focus`), créant ainsi un feedback visuel pour l'utilisateur.
*   **Contexte** : Choisir l'ombre appropriée en fonction du contexte et de l'importance de l'élément. Éviter d'utiliser des ombres trop lourdes pour des éléments secondaires.
*   **Responsivité** : L'effet des ombres doit être maintenu sur toutes les tailles d'écran, bien que leur intensité puisse être ajustée si nécessaire pour les petits écrans afin d'éviter l'encombrement.
*   **Accessibilité** : S'assurer que l'utilisation des ombres ne crée pas de problèmes de contraste ou de lisibilité pour les utilisateurs ayant des déficiences visuelles.

(Des exemples visuels de composants avec les différentes ombres appliquées seront insérés ici pour illustrer leur effet et leur utilisation.)
