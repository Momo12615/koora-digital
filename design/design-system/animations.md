# Animations

Les animations sont un aspect essentiel du Design System de Koora Digital, utilisées pour améliorer l'expérience utilisateur en fournissant un feedback visuel, en guidant l'attention et en rendant les transitions plus fluides et engageantes. Ce document définit les principes, les types et les règles d'utilisation de nos animations.

## Principes des Animations

*   **Fonctionnalité** : Les animations doivent toujours servir un objectif clair, qu'il s'agisse de fournir un feedback, d'indiquer un changement d'état ou de guider l'utilisateur.
*   **Subtilité** : Les animations doivent être fluides et discrètes, évitant les effets excessifs qui pourraient distraire ou ralentir l'utilisateur.
*   **Cohérence** : L'utilisation des animations doit être uniforme sur toutes les plateformes et tous les composants pour maintenir une expérience utilisateur prévisible.
*   **Performance** : Les animations doivent être optimisées pour garantir une performance fluide et réactive, même sur des appareils moins puissants.
*   **Accessibilité** : Offrir des options pour réduire ou désactiver les animations pour les utilisateurs sensibles aux mouvements.

## Types d'Animations

Notre Design System inclut plusieurs types d'animations, chacune adaptée à des interactions spécifiques :

### Micro-interactions

Les micro-interactions sont de petites animations qui fournissent un feedback immédiat à l'utilisateur suite à une action.

*   **Exemples** : Changement d'état d'un bouton au clic, animation d'une icône de 
like, ou une confirmation visuelle après l'envoi d'un formulaire.
*   **Durée** : Courte (généralement entre 100ms et 300ms).

### Transitions d'État

Ces animations gèrent les changements d'état des éléments, comme l'apparition ou la disparition d'un élément, ou le passage d'un état à un autre.

*   **Exemples** : Fondu enchaîné (fade-in/fade-out) pour l'apparition de modales, glissement (slide) pour l'ouverture de menus latéraux, ou changement de couleur d'un élément au survol.
*   **Durée** : Modérée (généralement entre 200ms et 500ms).

### Animations de Chargement (Loaders)

Les animations de chargement informent l'utilisateur qu'un processus est en cours et réduisent la perception d'attente.

*   **Exemples** : Spinners, barres de progression, ou squelettes de contenu (skeleton screens).
*   **Durée** : Continue tant que le processus est en cours, avec des boucles fluides.

### Animations de Navigation

Ces animations accompagnent les transitions entre les pages ou les sections, rendant l'expérience plus fluide.

*   **Exemples** : Glissement de page, fondu de contenu, ou effets de parallaxe.
*   **Durée** : Modérée à longue (généralement entre 300ms et 800ms).

## Propriétés d'Animation

Pour garantir la cohérence, nous définissons des propriétés standardisées pour nos animations :

*   **Durée (Duration)** : La durée d'une animation, exprimée en millisecondes (ms).
*   **Fonction de Temporisation (Easing Function)** : La courbe de vitesse de l'animation (par exemple, `ease-in-out`, `linear`, `cubic-bezier`). Nous privilégions les fonctions d'accélération et de décélération pour un rendu plus naturel.
*   **Délai (Delay)** : Le temps avant le début de l'animation.

## Règles d'Utilisation

*   **Pertinence** : Chaque animation doit avoir un but clair et améliorer l'expérience utilisateur, et non la compliquer.
*   **Modération** : Éviter l'abus d'animations. Trop d'animations peuvent rendre l'interface lente et distraire l'utilisateur.
*   **Performance** : Toujours privilégier les animations basées sur les propriétés CSS `transform` et `opacity` pour une meilleure performance.
*   **Tests** : Tester les animations sur différents appareils et navigateurs pour s'assurer de leur fluidité et de leur compatibilité.
*   **Documentation** : Chaque animation complexe ou réutilisable doit être documentée avec ses propriétés et son comportement attendu.

(Des exemples visuels des différentes animations, illustrant leur comportement et leur application, seront insérés ici.)
ici.)
