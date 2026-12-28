# Endpoints API manquants pour M9

Ce document recense les endpoints attendus par les écrans M9 (plateforme) mais **absents du contrat
officiel `docs/contrats/plateforme.yaml`**. Ils sont documentés dans `plateforme-facades.md` mais
n'ont pas encore de définition YAML ; à ajouter dans la prochaine révision du contrat avec l'équipe API.

---

## 1. Préférences de notification

| Méthode | Chemin attendu | Description |
|---------|----------------|-------------|
| `GET`   | `/api/plateforme/notifications/preferences` | Liste des préférences de l'utilisateur connecté (un objet par modèle) |
| `PUT`   | `/api/plateforme/notifications/preferences/{modele}` | Activer / désactiver l'e-mail pour un modèle de notification |

**Corps attendu (PUT) :**
```json
{ "emailActif": true }
```

**Réponse attendue :**
```json
{ "modele": "RESSOURCE_DISPONIBLE", "emailActif": true }
```

---

## 2. Accès support

| Méthode | Chemin attendu | Description |
|---------|----------------|-------------|
| `GET`   | `/api/plateforme/support` | Liste des accès support (admin d'institution, filtrée par `X-Institution-Id`) |
| `GET`   | `/api/plateforme/support/demandes` | Liste des demandes de l'admin plateforme |
| `POST`  | `/api/plateforme/support` | Créer une demande d'accès (admin plateforme) |
| `POST`  | `/api/plateforme/support/{id}/fermeture` | Fermer un accès support |

---

## 3. Compteur de notifications non lues

L'endpoint `GET /api/plateforme/notifications` renvoie une page paginée mais pas un compteur de
non-lues en tête. Le badge de la cloche calcule ce nombre localement sur la première page (taille 1),
ce qui ne reflète pas le total réel si l'utilisateur a plus d'une notification non lue.

**Endpoint suggéré :**

| Méthode | Chemin attendu | Description |
|---------|----------------|-------------|
| `GET`   | `/api/plateforme/notifications/non-lues/count` | Nombre de notifications non lues (`{ "count": 3 }`) |

---

## Impact côté UI

- Si les endpoints de préférences renvoient 404, l'écran `/notifications/preferences` affiche
  l'interface avec les valeurs par défaut (email actif) et les bascules restent actionnables.
- Si les endpoints d'accès support renvoient 404, l'écran `/plateforme/support` affiche un
  message vide sans erreur bloquante.
- Le badge de la cloche reste fonctionnel mais peut sous-compter les non-lues au-delà de la
  première page.
