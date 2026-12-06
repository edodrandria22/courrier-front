export interface Libelle {
  id: number;
  name: string;
}

export interface LibellePayload {
  name: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  data: T;
  message?: string;
}