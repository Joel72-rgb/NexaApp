export interface Publication {
  id?: number;
  contenu: string;
  image?: string;
  datePublication?: Date;
  utilisateurId: number;
  nombreLikes?: number;
}