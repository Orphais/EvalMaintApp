Application de gestion de bibliothèque en TypeScript - **SCHALLER Théo**

# Utilisation de l'app

## Installation de Déno

Pour utiliser cette application, vous aurez besoin de Deno (utilisation de l'app ou éxecution des tests)

Installer Deno :

    - Sur MacOS/Linux : curl -fsSL https://deno.land/install.sh | sh

    - Sur Windows : irm https://deno.land/install.ps1 | iex

Plus d'informations sur : https://deno.com/

## Executer l'application

Pour lancer l'application :

- executer : deno run src/main.ts

## Tests avec Deno

Pour lancer les tests :

- executer : deno test

# Structure

├── README.md\
├── TMA.md\
└── src/ -- CODE SOURCE\
├── main.ts\
├── class/ -- CLASSES DE L'APP\
│ ├── Bibliotheque.ts\
│ └── Livre.ts\
└── test/ -- CLASSES DE TESTS\
└── Bibliotheque.test.ts\
