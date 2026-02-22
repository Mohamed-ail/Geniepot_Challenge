



# Geniepot – Page Portfolio Créateur

Ce projet est une **Page Portfolio Créateur** pour Geniepot, une plateforme de marketing d’influence basée sur la performance au Maroc.  
La page permet de mettre en avant les campagnes passées, les statistiques de performance et les meilleures publications du créateur.

---

## 🔹 Fonctionnalités

- **Profil du créateur**  
  Affiche le nom, le pseudo, la bio et éventuellement le nombre de followers.

- **Statistiques de performance**  
  Calculées à partir des submissions **validées seulement** :
  - Nombre total de publications
  - Total des vues
  - Total des gains (MAD)
  - Moyenne des vues par publication
  - Plateforme la plus performante

- **Campagnes passées**  
  Liste des campagnes avec le nombre de publications validées par campagne.

- **Meilleures publications**  
  Affiche les 3 publications avec le plus de vues, incluant plateforme, vues et gains.

---

## 🔹 Détails techniques

- **React** pour l’interface utilisateur
- **React Router** pour le routage dynamique :
  - Exemple : `/creators/creator_001`
- **Récupération des données** via `fetch()` depuis des fichiers JSON mock.
- **Gestion de l’état** avec `useState` et `useEffect`.
- **Statistiques dérivées** calculées dans `utils/statsCalculator.js`.
- **Composants réutilisables** :
  - `ProfileHeader`
  - `StatsSection`
  - `CampaignList`
  - `TopSubmissions`
- **Filtrage** : seules les publications `validated` sont prises en compte.
- **Tri** : les meilleures publications sont triées par vues décroissantes.
- **Structure propre des dossiers** :# Geniepot_Challenge
