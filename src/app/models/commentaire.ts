export interface Commentaire {
  id?: number;
  contenu: string;
  dateCommentaire?: Date;
  utilisateurId: number;
  publicationId: number;
}