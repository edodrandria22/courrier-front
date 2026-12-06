// ─── Entités de base ───────────────────────────────────────────────────────

import { User } from "@/features/auth/types/login";

export interface PieceJointe {
  id: number;
  nom: string;
  type: string;          // mime type (ex: application/pdf)
  dateFin: string | null;
  createdAt: string;
  typeFichier?:string;
}

// ─── Courrier ──────────────────────────────────────────────────────────────

// export type CourrierStatut = 'en_cours' | 'finalise' | 'archive';


// export interface CourrierItem {
//   id: number;
//   reference: string;
//   email: string;
//   nom: string;
//   prenom: string;
//   telephone: string;
//   object: string;
//   description?: string;
//   createdAt?: string;
//   cloturePar: User

  
// }

// Utilisé pour le formulaire de création
export interface CourrierFormData {
  objet: string;
  description?: string;
  nomDemandeur: string;
  prenomDemandeur?: string;
  emailDemandeur: string;
  dateFin?: string;
}

// ─── Message (transfert d'un courrier) ────────────────────────────────────

export interface MessageCourrier {
  id: number;
  createdAt: string;
  isReadAt: string | null;
  isAttenteAt?: string | null;
  observation: string | null;
  dateValidation: string | null;
  bordureau: string| null;
  courrier: Courrier;
  
  // Relations utilisateurs
  expediteur?: User;
  destinataire: User;

  fichiers: PieceJointe[];
  numeroExpediteur?: number;
  numeroDestinataire?: number;
}
export interface DetailPersonne {
  name: string;
  prenom: string|null;
  email: string|null;
  telephone: string|null;
  matricule:number|null;
  employeurId: number|null;
  employeur?:string|null;
  entiteId:number|null;
  entite?:string|null;
}
// Kept for backward compatibility with CourrierForm
export interface Courrier {
  id?: number;
  reference?: string;
  object: string;
  description?: string;
  numero?:number;
  dateValidation?: string;
  createdAt?: string;
  createur?: User;
  cloturePar?: User | null;
  statut?: string;
  isReadAt?: string | null;
  expediteur?: User | null;
  destinataire?: User | null;
  isSend?: boolean;
  dateMessage?: string;
  isConfidentiel?: boolean;
  historiqueId?: number;
  numRef?: number;
  observation?: string;
  detailPersonnes: Array<DetailPersonne>;
  isTraiterAt?: string|null ;
  isAttenteAt?: string | null;
  messageId?:string|null
  numeroExpediteur?: number;
  bordureau: string|null;
  libelleId: number|null;
  libelle: string|null;
}

export interface Statistique {
    nonTraite: number;
    recu?: number;
    envoye?: number;
    traite?: number;
    lu?: number;
    nonLu: number;
    attente: number;
    
}
export interface Entites{
  id: number,
  name: string
}
export interface Employeur{
  id: number,
  name: string
}
