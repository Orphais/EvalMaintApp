import { Bibliotheque } from "../class/Bibliotheque.ts";
import { Livre } from "../class/Livre.ts";

import { assertEquals } from "jsr:@std/assert";
import assert from "node:assert/strict";

Deno.test("Test ajout livre dans bibliothèque", () => {
  const livre = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry");
  const bibliotheque = new Bibliotheque([]);

  bibliotheque.ajouterLivre(livre);

  assertEquals(bibliotheque.livres.length, 1);
});

Deno.test("Ajout livre alors que déjà dans biblio", () => {
  const livre = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry");
  const bibliotheque = new Bibliotheque([]);

  bibliotheque.ajouterLivre(livre);

  // Essayer d'ajouter le même livre
  assert.throws(() => {
    bibliotheque.ajouterLivre(livre);
  }, Error);
});
