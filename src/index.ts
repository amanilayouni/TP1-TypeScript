
//exo 1 les enum

enum StatutCommande {
  EnAttente,
  Expediee,
  Livree
}

interface Commande {
  id: number;
  statut: StatutCommande;
}

function afficherEtat(commande: Commande): void {
  if (commande.statut === StatutCommande.Livree) {
    console.log("Colis reçu !");
  } else {
    console.log("En cours d'acheminement");
  }
}


const c1: Commande = { id: 1, statut: StatutCommande.EnAttente };
const c2: Commande = { id: 2, statut: StatutCommande.Livree };

afficherEtat(c1);
afficherEtat(c2);


//exo 2 classes et encapsulation

interface Livre {
  titre: string;
  auteur: string;
}


class Bibliotheque {
  private catalogue: Livre[] = [];

  public ajouterLivre(nouveauLivre: Livre): void {
    this.catalogue.push(nouveauLivre);
  }

  public obtenirNombreLivres(): number {
    return this.catalogue.length;
  }
}


const maBibliotheque = new Bibliotheque();

maBibliotheque.ajouterLivre({ titre: "me before you", auteur: "jojo moyes" });
maBibliotheque.ajouterLivre({ titre: "The notebook", auteur: "nicolas sparks" });

console.log("Nombre de livres =", maBibliotheque.obtenirNombreLivres());



// exo 3 Introduction aux Génériques 

class Boite<T> {
  contenu: T;

  constructor(valeur: T) {
    this.contenu = valeur;
  }

  regarder(): T {
    return this.contenu;
  }
}

const boiteAString = new Boite<string>("Bonjour");
const boiteANumber = new Boite<number>(42);

console.log(boiteAString.regarder());
console.log(boiteANumber.regarder());



// exo 4 Les "Utility Types"

function mettreAJourLivre(livreOriginal: Livre, modifications: Partial<Livre>): Livre {
  return { ...livreOriginal, ...modifications };
}

const livre1: Livre = { titre: "me before you", auteur: "jojo moyes" };

const livreModifie = mettreAJourLivre(livre1, { auteur: "Amani layouniii" });
console.log(livreModifie);




