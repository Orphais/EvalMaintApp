import { Bibliotheque } from "./class/Bibliotheque.ts";
import { Livre } from "./class/Livre.ts";

function main() {
  const livre1 = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry");
  const livre2 = new Livre("Les Misérables", "Victor Hugo");
  const bibliotheque = new Bibliotheque([]);

  bibliotheque.ajouterLivre(livre1);
  bibliotheque.ajouterLivre(livre2);

  console.log(bibliotheque);
}

main();
