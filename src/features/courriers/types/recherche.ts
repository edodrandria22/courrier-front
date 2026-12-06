export interface CourrierSearchCriteria {
  reference?: string;
  object?: string;
  description?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  matricule?: number;
  employeur?: string;
  utilisateurId?: number;
  isSend?: boolean;
  numero?: number;
  dateDebut?: string;
  dateFin?: string;
  statut?: 'en_cours' | 'finalise' | 'en_attente';
  date?: string; // Pour la pagination (dans le DTO)
  isConfidentiel?: boolean;
  numeroExpediteur?: number;
  numeroDestinataire?: number;
  dateMessageDebut?: string;
  dateMessageFin?: string;
  dateReceptionDebut?: string;
  dateReceptionFin?: string;
  bordureau?: string;
  entiteId?: number;
  libelleId?: number;
}

