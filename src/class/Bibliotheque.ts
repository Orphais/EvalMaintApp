import { Livre } from "./Livre.ts";

export class Bibliotheque {
  private _livres: Array<Livre>;

  constructor(livres: Array<Livre>) {
    this._livres = livres;
  }

  public get livres(): Array<Livre> {
    return this._livres;
  }

  public ajouterLivre(livre: Livre) {
    if (livre.auteur == "" || livre.titre == "")
      throw new Error("Autour ou titre vide");

    this.livres.forEach((element) => {
      if (element == livre) throw new Error("Livre déja dans la bibliothèque");
    });

    this._livres.push(livre);
  }

  public rechercherLivre(titre: string) {
    for (const livre in this.livres) {
      if (livre.includes(titre)) return Livre;
      else return new Livre("", "");
    }
  }
}
