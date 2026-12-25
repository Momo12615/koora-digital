# Spacing

L'espacement est un élément crucial du Design System de Koora Digital, garantissant la clarté visuelle, la lisibilité et l'organisation de nos interfaces. Un système d'espacement cohérent aide à établir une hiérarchie visuelle claire et à améliorer l'expérience utilisateur en créant un rythme harmonieux entre les éléments.

## Principes d'Espacement

Nous utilisons un système d'espacement basé sur une grille de 4px, ce qui signifie que toutes les valeurs d'espacement sont des multiples de 4. Cette approche modulaire assure une cohérence et une prévisibilité dans la disposition des éléments.

## Échelle d'Espacement

L'échelle d'espacement est définie par une série de valeurs prédéfinies, allant des plus petites pour les micro-espacements aux plus grandes pour les sections principales. Ces valeurs sont utilisées pour les marges (margin), les rembourrages (padding) et les espacements entre les composants (gap).

| Token d'Espacement | Valeur (px) | Usage                                                              |
| :----------------- | :---------- | :----------------------------------------------------------------- |
| `spacing-xs`       | 4px         | Très petits espacements (ex: entre une icône et un texte court)    |
| `spacing-sm`       | 8px         | Petits espacements (ex: padding interne de boutons, éléments de liste) |
| `spacing-md`       | 12px        | Espacements moyens (ex: entre des champs de formulaire, items de navigation) |
| `spacing-lg`       | 16px        | Grands espacements (ex: padding de cartes, sections de contenu)    |
| `spacing-xl`       | 24px        | Très grands espacements (ex: entre des sections principales)       |
| `spacing-2xl`      | 32px        | Espacements majeurs (ex: entre des blocs de contenu importants)    |
| `spacing-3xl`      | 48px        | Espacements de section (ex: entre le header et le contenu principal) |
| `spacing-4xl`      | 64px        | Espacements de page (ex: marges latérales de la page)              |
| `spacing-5xl`      | 96px        | Espacements extra-larges (ex: sections de héros)                   |
| `spacing-6xl`      | 128px       | Espacements maximaux (ex: sections de pied de page)                |

## Règles d'Utilisation

*   **Consistance** : Toujours utiliser les tokens d'espacement définis pour garantir une uniformité visuelle. Éviter les valeurs d'espacement arbitraires.
*   **Hiérarchie** : Utiliser des espacements plus grands pour séparer des blocs de contenu importants et des espacements plus petits pour regrouper des éléments connexes.
*   **Lisibilité** : Un espacement adéquat améliore la lisibilité du texte et la clarté des interfaces en réduisant l'encombrement visuel.
*   **Responsivité** : Les valeurs d'espacement peuvent être ajustées pour s'adapter aux différents points de rupture (breakpoints) des appareils mobiles et de bureau, tout en maintenant les proportions et la cohérence.
*   **Flexibilité** : Bien que le système soit basé sur une grille de 4px, il est possible d'utiliser des multiples de 8px pour des espacements plus importants afin de simplifier la mise en œuvre dans certains contextes de développement.

(Des exemples visuels illustrant l'application de ces espacements dans différents scénarios d'interface utilisateur seront insérés ici.)
