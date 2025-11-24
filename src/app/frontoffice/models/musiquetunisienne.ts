import { Commentaire } from "./commentaire";

export interface Musiquetunisienne {
  id: number;
  nomartiste: string; 
  titre: string;
  photo: string;
  genre: string;
  duree: number;
  ouvert:boolean;
  audioURL: string;
  description: string;
  dateCreation: string;
  categorie: string;
  comments: Commentaire[]  
}

export type { Commentaire };
