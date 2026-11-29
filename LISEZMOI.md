# Ecom – Angular + API .NET 8 (version étudiant)

Deux dossiers :

| Dossier  | Rôle | Techno |
|----------|------|--------|
| `back/`  | API (produits, catégories, panier, comptes, commandes, avis) | ASP.NET Core 8 + EF Core + SQL Server LocalDB |
| `front/` | Site de la boutique | Angular 17 + Bootstrap 5 |

## 1. Ce qu'il faut installer (une seule fois)

- **Visual Studio 2022** avec la charge de travail « Développement web et ASP.NET ».
  Elle installe le **SDK .NET 8** et **SQL Server LocalDB**. Il n'y a rien d'autre à configurer.
- **Node.js 20 LTS** : https://nodejs.org

Redis, compte Gmail et Stripe ne sont **plus nécessaires**.

## 2. Lancer le back (toujours en premier)

1. Ouvrir `back/Ecom.sln` dans Visual Studio.
2. En haut, à côté du bouton ▶, choisir le profil **`http`**.
3. Appuyer sur **F5**. Swagger s'ouvre sur `http://localhost:5059/swagger`.

Au premier démarrage, la base `EcomStudent` est **créée automatiquement**, avec 3 catégories et 9 produits
avec leurs photos. Il n'y a pas besoin de lancer `Update-Database`.

Sans Visual Studio, en ligne de commande :
```
cd back
dotnet run --project Ecom.API --launch-profile http
```

## 3. Lancer le front

Dans un autre terminal :
```
cd front
npm install      (seulement la première fois)
npm start
```
Le site s'ouvre sur **http://localhost:4200**.

Le front appelle l'API via un proxy (`front/proxy.conf.json` → `http://localhost:5059`).
Il n'y a donc **aucun problème de CORS ni de cookie**.

## 4. Ce que fait le site

- **Boutique** : recherche, filtre par catégorie, tri par prix, pagination.
- **Fiche produit** : photos, ajout au panier avec quantité, avis (étoiles + commentaire).
- **Panier** : modifier les quantités, supprimer un article, voir le sous-total.
- **Inscription / Connexion** : le mot de passe doit contenir une majuscule, une minuscule, un chiffre
  et un symbole, par exemple `Test@123`.
- **Commande** (connexion obligatoire) : adresse, mode de livraison, récapitulatif. La commande est
  enregistrée avec le statut `Pending`, sans paiement en ligne.
- **Mes commandes** : la liste et le détail de chaque commande.
- **Admin** : ajouter, modifier et supprimer des catégories ; ajouter des produits avec leurs photos et
  supprimer des produits.

## 5. Modifications faites dans le back (pour qu'il démarre partout)

| Fichier | Changement | Pourquoi |
|---|---|---|
| `CustomerBasketRepositry.cs`, `UnitOfWork.cs`, `infrastructureRegisteration.cs` | Le panier est gardé en mémoire (`IMemoryCache`) au lieu de Redis | Redis n'est pas installé sur les PC Windows, et l'API plantait sans lui |
| `AuthRepositry.cs` | Le compte est actif dès l'inscription. Un échec d'envoi d'e-mail ne fait plus planter l'API. Se connecter avec un e-mail inconnu ne provoque plus d'erreur 500 | Avant, il fallait confirmer l'e-mail via un compte Gmail |
| `AccountController.cs` | Cookie `token` en `SameSite=Lax`, sans `Domain` ni `Secure`. `[Authorize]` ajouté sur `get-address-for-user` | La connexion fonctionne sur `http://localhost` |
| `ProductsController.cs` | `[FromForm]` sur Add-Product / Update-Product | Permet l'envoi des photos (multipart) |
| `OrderService.cs` | La commande fonctionne sans paiement Stripe. Message d'erreur clair si le panier est vide | Avant, chaque nouvelle commande sans paiement **supprimait la précédente** |
| `ExceptionsMiddleware.cs` | Limite passée à 1000 requêtes / 30 s, avec un `return` après l'erreur 429 | Avec 80 requêtes, le site se bloquait vite à cause des images |
| `Program.cs` + `DemoData.cs` | Migration automatique et données de démo. HTTPS forcé seulement en production | Démarrage en une étape |
| `appsettings.json` | `(localdb)\MSSQLLocalDB`, base `EcomStudent` | C'est l'instance LocalDB installée par défaut avec Visual Studio |

## 6. Problèmes fréquents

- **« Le serveur (API .NET) ne répond pas »** : le back n'est pas lancé, ou il n'est pas lancé avec le profil `http`
  (port 5059).
- **Erreur de connexion à SQL Server au démarrage du back** : LocalDB n'est pas installé. Avec SQL Server Express,
  remplacer la chaîne dans `back/Ecom.API/appsettings.json` par :
  `Server=.\\SQLEXPRESS;Database=EcomStudent;Trusted_Connection=True;TrustServerCertificate=True`
- **Le panier est vide après un redémarrage du back** : c'est normal, il est gardé en mémoire.
- **Repartir de zéro** : supprimer la base `EcomStudent` (Visual Studio → Explorateur d'objets SQL Server) puis relancer le back.
