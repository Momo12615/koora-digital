# Forms

Les formulaires sont des composants essentiels pour l'interaction utilisateur dans les produits numériques de Koora Digital. Ils sont conçus pour être intuitifs, accessibles et visuellement cohérents avec le reste de notre identité de marque. Ce document détaille les différents types de champs de formulaire, leurs états et les règles d'utilisation pour garantir une expérience utilisateur optimale.

## Principes des Formulaires

*   **Clarté** : Les libellés et les messages d'aide doivent être clairs et concis, guidant l'utilisateur à travers le processus de saisie.
*   **Accessibilité** : Tous les champs de formulaire doivent être accessibles aux utilisateurs de technologies d'assistance, avec des libellés correctement associés et des indicateurs de focus visibles.
*   **Feedback** : Fournir un feedback immédiat et clair à l'utilisateur sur l'état de ses saisies (erreurs, succès, validation).
*   **Cohérence** : Maintenir une apparence et un comportement uniformes pour tous les éléments de formulaire.

## Types de Champs de Formulaire

Notre Design System inclut les types de champs de formulaire les plus courants, chacun avec ses spécifications :

### Champs de Texte (Input Text)

Utilisés pour la saisie de texte court (nom, email, mot de passe, etc.).

*   **Apparence** : Fond blanc, bordure grise (`#6B7280`) de 1px, coins légèrement arrondis (`border-radius: 6px`).
*   **Focus** : Bordure orange (`#F59E0B`) ou bleu clair (`#0EA5E9`) lors de la sélection.
*   **Placeholder** : Texte d'aide gris clair.

### Zones de Texte (Textarea)

Utilisées pour la saisie de texte long (messages, commentaires).

*   **Apparence** : Similaire aux champs de texte, mais avec une hauteur ajustable.
*   **Redimensionnement** : Peut être redimensionnable verticalement par l'utilisateur, si nécessaire.

### Sélecteurs (Select Dropdowns)

Permettent à l'utilisateur de choisir une option parmi une liste prédéfinie.

*   **Apparence** : Similaire aux champs de texte, avec une icône de flèche pour indiquer le menu déroulant.

### Cases à Cocher (Checkboxes)

Utilisées pour sélectionner une ou plusieurs options dans une liste.

*   **Apparence** : Carré de 16x16px, bordure grise. Coche orange (`#F59E0B`) ou bleu pétrole (`#083D4A`) à la sélection.

### Boutons Radio (Radio Buttons)

Utilisés pour sélectionner une seule option parmi un groupe.

*   **Apparence** : Cercle de 16x16px, bordure grise. Point central orange (`#F59E0B`) ou bleu pétrole (`#083D4A`) à la sélection.

### Interrupteurs (Toggle Switches)

Permettent d'activer ou de désactiver une option.

*   **Apparence** : Piste grise, curseur blanc. Piste orange (`#F59E0B`) ou bleu clair (`#0EA5E9`) lorsque l'interrupteur est activé.

## États des Champs de Formulaire

Chaque champ de formulaire doit avoir des états visuels clairs pour informer l'utilisateur :

*   **Normal** : L'état par défaut du champ.
*   **Focus** : Indique que le champ est actuellement sélectionné par l'utilisateur.
*   **Erreur** : Bordure rouge (`#EF4444`) et message d'erreur clair en dessous du champ.
*   **Succès/Validé** : Bordure verte (`#22C55E`) pour indiquer une saisie correcte.
*   **Désactivé** : Fond grisé, texte estompé, et non interactif.

## Règles d'Utilisation

*   **Libellés** : Toujours associer un libellé clair à chaque champ de formulaire. Les libellés doivent être placés au-dessus ou à gauche du champ.
*   **Messages d'aide** : Utiliser des textes d'aide (placeholders ou textes descriptifs) pour guider l'utilisateur sur le format ou le type d'information attendu.
*   **Validation** : Implémenter une validation en temps réel lorsque possible, et fournir des messages d'erreur spécifiques et utiles.
*   **Ordre de tabulation** : Assurer un ordre de tabulation logique pour faciliter la navigation au clavier.
*   **Responsivité** : Les formulaires doivent s'adapter aux différentes tailles d'écran, en réorganisant les champs si nécessaire pour maintenir la lisibilité et l'utilisabilité.

(Des exemples visuels de chaque type de champ de formulaire, dans leurs différents états, seront insérés ici.)
