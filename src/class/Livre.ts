export class Livre {
  private _titre: string;
  private _auteur: string;

  constructor(titre: string, auteur: string) {
    this._titre = titre;
    this._auteur = auteur;
  }

  public get titre() {
    return this._titre;
  }

  public set titre(val: string) {
    this._titre = val;
  }

  public get auteur() {
    return this._auteur;
  }

  public set auteur(val: string) {
    this._auteur = val;
  }
}
