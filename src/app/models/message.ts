export interface Message {
  id?: number;
  contenu: string;
  expediteurId: number;
  destinataireId: number;
  dateEnvoi?: Date;
  lu?: boolean;
}
