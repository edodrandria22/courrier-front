import { logger } from '@/lib/logger';
import { ApiResponse, Libelle, LibellePayload } from '../types/libelle';
import { useFetchAuth } from '@/hooks/useFetchAuth';

const fetchAuth = useFetchAuth();

export const libelleService = {
  getLibelles: async (): Promise<Libelle[]> => {
    try {
      const res = await fetchAuth('/api/libelles', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        cache: 'no-store',
      });

      if (!res.ok) {
        await logger.error('libelleService.getLibelles - Réponse HTTP KO', res);
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || `Erreur serveur: ${res.status}`);
      }

      const responseData: ApiResponse<Libelle[]> | Libelle[] = await res.json();
      const data = Array.isArray(responseData) ? responseData : responseData.data;
      return Array.isArray(data) ? data : [];
    } catch (error) {
      throw error;
    }
  },

  createLibelle: async (
    payload: LibellePayload
  ): Promise<Libelle> => {
    try {
      const response = await fetchAuth('/api/libelles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ name: payload.name }),
      });

      if (!response.ok) {
        // await logger.error('libelleService.createLibelle - Réponse HTTP KO', response);
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || `Erreur serveur: ${response.status}`);
      }

      const responseData: ApiResponse<Libelle> | Libelle = await response.json();
      return 'data' in responseData ? responseData.data : responseData;
    } catch (error) {
      throw error;
    }
  },

  updateLibelle: async (
    id: number,
    payload: LibellePayload
  ): Promise<Libelle> => {
    try {
      const response = await fetchAuth(`/api/libelles/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ name: payload.name }),
      });

      if (!response.ok) {
        await logger.error('libelleService.updateLibelle - Réponse HTTP KO', response);
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || `Erreur serveur: ${response.status}`);
      }

      const responseData: ApiResponse<Libelle> | Libelle = await response.json();
      return 'data' in responseData ? responseData.data : responseData;
    } catch (error) {
      throw error;
    }
  },

  deleteLibelle: async (
    id: number
  ): Promise<boolean> => {
    try {
      const response = await fetchAuth(`/api/libelles/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        await logger.error('libelleService.deleteLibelle - Réponse HTTP KO', response);
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || `Erreur serveur: ${response.status}`);
      }

      return true;
    } catch (error) {
      throw error;
    }
  },
};