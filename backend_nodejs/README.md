## initialiser le projet

```bash
npm init -y # generer un fichier package.json avec les valeurs par défaut
```
## installer les dépendances
```bash
npm install typescript --save-dev 
#ou npm install typescript -D  # installer typescript en tant que dépendance de développement.Generer un fichier 
package-lock.json qui enregistre les versions exactes des dépendances installées.

 ## @typenode/node
# utilisation des types spécifiques à l'environnement de node. 
# avec @typenode/node on peut utiliser import sans donner de type
npm install --save-dev @types/node 
# ou npm install -D @types/node

## installer express

npm install express 
ensuite npm install express --save-dev @types/express
```
express est un framework web pour Node.js qui facilite la création d'applications web et d'API. Il fournit une structure minimale et flexible pour gérer les requêtes HTTP, les routes, les middlewares, etc.
une bibliotheque gere des fonctionnalités spécifiques. Alors que un framework est une structure plus large qui fournit une base pour le développement d'applications.



installer tconfig.json
```bash
npx tsc --init
```

## installer prisma 
```bash
npm install prisma --save-dev ou npm install prisma -D

## installer le client prisma
npm install @prisma/client

## generer le fichier de configuration de prisma
npx prisma init --datasource-provider mysql
```

verifier et formater les models
```bash
npx prisma format
```

## migrer la base de données
```bash
npx prisma migrate dev --name initial
```
## documentation du fichier package.json
ce fichier est un fichier de configuration pour les projets Node.js. Il contient des informations sur le projet, telles que son nom, sa version, ses dépendances, ses scripts, etc.
il est utilisé par npm (Node Package Manager) pour gérer les dépendances et les scripts du projet.
### champs principaux
- `name`: le nom du projet
- `version`: la version du projet
- `description`: une brève description du projet
- `main`: le point d'entrée du projet (fichier principal)
- `scripts`: une liste de scripts que vous pouvez exécuter avec npm (par exemple, `start`, `test`, etc.)
- `dependencies`: une liste des dépendances du projet (packages nécessaires pour que le projet fonctionne)
- `devDependencies`: une liste des dépendances de développement (packages nécessaires uniquement pour le développement)
- `author`: l'auteur du projet
- `license`: la licence du projet (par exemple, MIT, ISC, etc.)
 "start": "node index.js",