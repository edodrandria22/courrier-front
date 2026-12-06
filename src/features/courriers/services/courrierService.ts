import { User } from '@/features/auth/types/login';
import { MessageCourrier, Courrier, Statistique, Entites, Employeur } from '../types/courrier';
import { CourrierSearchCriteria } from '../types/recherche';
import { logger } from '@/lib/logger';
import { useFetchAuth } from '@/hooks/useFetchAuth';


export const courrierService = {
  // ─── Courriers ───────────────────────────────────────────────────────────

  getCourriers: async (reference?: string,dateCursor?: string): Promise<Courrier[]> => {
    try {
      const fetchWithAuth = useFetchAuth();
      // 1. Construire l'URL avec le paramètre de recherche si la date est fournie
      const params = new URLSearchParams();

      params.set("limit", process.env.NEXT_PUBLIC_NB_LIMIT_COURRIERS || "10");

      if (dateCursor) {
        params.set("date", dateCursor);
      }

      if (reference) {
        params.set("reference", reference);
      }

      const url = `/api/courriers?${params.toString()}`;
      const res = await fetchWithAuth(url);

      if (!res.ok) {
          // Optionnel : passer plus de détails au logger pour le débogage
          await logger.error('courrierService.getCourriers', res);
          throw new Error('Impossible de charger les courriers');
      }

      const json = await res.json();
      
      // On retourne json.data car votre backend Symfony utilise jsonSuccess($data)
      return json.data as Courrier[];
    } catch (error) {
      logger.exception('courrierService.getCourriers - Exception', error);
      throw error;
    }
  },

  getCourriersByUser: async (dateCursor?: string,isTraiterAt?: boolean|null, isRecu?: boolean|null,isEnAttente?: boolean|null): Promise<Courrier[]> => {
    try {
      const fetchWithAuth = useFetchAuth();
      // 1. Construire l'URL avec le paramètre de recherche si la date est fournie
      const params = new URLSearchParams();

      params.set("limit", process.env.NEXT_PUBLIC_NB_LIMIT_COURRIERS || "10");

      if (dateCursor) {
        params.set("date", dateCursor);
      }

      if (isTraiterAt !== null && isTraiterAt !== undefined) {
        params.set("isTraiterAt", String(isTraiterAt));
      }

      if (isRecu !== null && isRecu !== undefined) {
        params.set("isRecu", String(isRecu));
      }
      
      if (isEnAttente !== null && isEnAttente !== undefined) {
        params.set("isEnAttente", String(isEnAttente));
      }

    const url = `/api/courriers/getAllbyUser?${params.toString()}`;

    const res = await fetchWithAuth(url);
      if (!res.ok) {
          // Optionnel : passer plus de détails au logger pour le débogage
          await logger.error(`courrierService.getCourriersByUser (date: ${dateCursor})`, res);
          throw new Error('Impossible de charger vos courriers');
      }
      const json = await res.json();
      // console.log('📋 API getAllbyUser - premier courrier:', JSON.stringify(json.data?.[0], null, 2));
      return json.data as Courrier[];
    } catch (error) {
      logger.exception('courrierService.getCourriersByUser - Exception', error);
      throw error;
    }
  },
  getCourriersByUserSend: async (dateCursor?: string): Promise<Courrier[]> => {
    try {
      const fetchWithAuth = useFetchAuth();
      // 1. Construire l'URL avec le paramètre de recherche si la date est fournie
      const params = new URLSearchParams();
      
      params.set("limit", process.env.NEXT_PUBLIC_NB_LIMIT_COURRIERS || "10");
      
      if (dateCursor) {
        params.set("date", dateCursor);
      }
      
      const url = `/api/courriers/getAllbyUserSend?${params.toString()}`;

      const res = await fetchWithAuth(url);

      if (!res.ok) {
          // Optionnel : passer plus de détails au logger pour le débogage
          await logger.error(`courrierService.getCourriersByUser (date: ${dateCursor})`, res);
          throw new Error('Impossible de charger vos courriers');
      }
      const json = await res.json();
      // console.log('📋 API getAllbyUser - premier courrier:', JSON.stringify(json.data?.[0], null, 2));
      return json.data as Courrier[];
    } catch (error) {
      logger.exception('courrierService.getCourriersByUser - Exception', error);
      throw error;
    }
  },

  getCourrierById: async (id: number): Promise<Courrier | null> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/${id}`);
      if (!res.ok) {
        await logger.error(`courrierService.getCourrierById(${id})`, res);
        return null;
      }
      const json = await res.json();
      return json.data as Courrier;
    } catch (error) {
      logger.exception('courrierService.getCourrierById - Exception', error);
      throw error;
    }
  },

  createCourrier: async (data: Courrier, files: File[] = []): Promise<{ success: boolean; error?: string; courrier?: Courrier }> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const formData = new FormData();

      // 1. Champs simples
      if(data.numero) {
        formData.append('numeroArrive', data.numero.toString());
      }
      formData.append('object', data.object);
      formData.append('description', data.description || '');
      formData.append('isConfidentiel', (data.isConfidentiel ?? false).toString());
      formData.append('observation', data.observation || '');
      
      formData.append('detailPersonnes', JSON.stringify(data.detailPersonnes));

      // 3. Fichiers (si vous réactivez l'envoi de fichiers)
      if (files) {
        Array.from(files).forEach((file) => {
          formData.append('fichiers[]', file);
        });
      }

      // 4. Envoi de la requête
      const res = await fetchWithAuth('/api/courriers', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) {
        await logger.error('courrierService.createCourrier', res);
        const json = await res.json();
        return { success: false, error: json.error ?? json.message ?? 'Erreur lors de la création' };
      }
      
      return { success: true, courrier: (await res.json()).data };
    } catch (error) {
      logger.exception('courrierService.createCourrier - Exception', error);
      return { success: false, error: 'Erreur lors de la création' };
    }
  },

  // ─── Messages d'un courrier ──────────────────────────────────────────────

  getMessagesByCourrier: async (idCourrier: number, dateCursor?: string): Promise<MessageCourrier[]> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const params = new URLSearchParams();
      
      params.set("limit", process.env.NEXT_PUBLIC_NB_LIMIT_MESSAGES || "10");
      
      if (dateCursor) {
        params.set("date", dateCursor);
      }
      
      const url = `/api/courriers/${idCourrier}/messages?${params.toString()}`;

      const res = await fetchWithAuth(url);
      if (!res.ok) {
        await logger.error(`courrierService.getMessagesByCourrier(${idCourrier}, ${dateCursor})`, res);
        throw new Error('Impossible de charger les messages');
      }
      const json = await res.json();
      return json.data as MessageCourrier[];
    } catch (error) {
      logger.exception('courrierService.getMessagesByCourrier - Exception', error);
      throw error;
    }
  },

  // ─── Fichiers ─────────────────────────────────────────────────────────────

  downloadFichier: async (id: number): Promise<{ blob: Blob; nom: string; type: string }> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/fichiers/${id}/download`)
      if (!res.ok) throw new Error('Impossible de télécharger le fichier')
      const blob = await res.blob()
      const disposition = res.headers.get('content-disposition') ?? ''
      const nom = disposition.match(/filename="?([^"]+)"?/)?.[1] ?? 'fichier'
      const type = res.headers.get('content-type') ?? 'application/octet-stream'
      return { blob, nom, type }
    } catch (error) {
      logger.exception('courrierService.downloadFichier - Exception', error);
      throw error;
    }
  },

  // ─── Actions ──────────────────────────────────────────────────────────────

  cloturerCourrier: async (id: number): Promise<Courrier> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/${id}/cloturer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        await logger.error(`courrierService.cloturerCourrier(${id})`, res);
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Impossible de clôturer le courrier');
      }
      const json = await res.json();
      return json.data as Courrier;
    } catch (error) {
      logger.exception('courrierService.cloturerCourrier - Exception', error);
      throw error;
    }
  },

  // ─── Recherche ─────────────────────────────────────────────────────────────

  searchCourriers: async (criteria: CourrierSearchCriteria, date?: string): Promise<Courrier[]> => {
    try {
      const fetchWithAuth = useFetchAuth();
      
      // Ajouter la date du jour par défaut si aucune date n'est fournie
      const searchCriteria = {
        ...criteria,
        date: date || null // Ajouter la date de pagination dans le DTO
      };
      const params = new URLSearchParams();
      
      params.set("limit", process.env.NEXT_PUBLIC_NB_LIMIT_COURRIERS || "10");
      const res = await fetchWithAuth('/api/courriers/recherche?' + params.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(searchCriteria),
      });

      if (!res.ok) {
        // await logger.error('courrierService.searchCourriers', res);
        throw new Error('Impossible de rechercher les courriers');
      }
      const json = await res.json();
      return json.data as Courrier[];
    } catch (error) {
      // logger.exception('courrierService.searchCourriers - Exception', error);
      throw error;
    }
  },
  searchCourriersReference: async (criteria: CourrierSearchCriteria, date?: string): Promise<Courrier[]> => {
    try {
      const fetchWithAuth = useFetchAuth();
      
      // Ajouter la date du jour par défaut si aucune date n'est fournie
      const searchCriteria = {
        ...criteria,
        date: date || null // Ajouter la date de pagination dans le DTO
      };
      const params = new URLSearchParams();
      
      params.set("limit", process.env.NEXT_PUBLIC_NB_LIMIT_COURRIERS || "10");
      const res = await fetchWithAuth('/api/courriers/rechercheReference?' + params.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(searchCriteria),
      });

      if (!res.ok) {
        // await logger.error('courrierService.searchCourriers', res);
        throw new Error('Impossible de rechercher les courriers');
      }
      const json = await res.json();
      return json.data as Courrier[];
    } catch (error) {
      // logger.exception('courrierService.searchCourriers - Exception', error);
      throw error;
    }
  },
  updateCourrier: async (id: number, data: Courrier): Promise<{ success: boolean; error?: string; courrier?: Courrier }> => {
   try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          object: data.object,
          description: data.description,
          isConfidentiel: data.isConfidentiel ?? false,
          detailPersonnes: data.detailPersonnes
        }),
      });
      if (!res.ok) {
        await logger.error('courrierService.updateCourrier', res);
        const json = await res.json();
        return { success: false, error: json.error ?? json.message ?? 'Erreur lors de la mise à jour' };
      }
      
      return { success: true, courrier: (await res.json()).data };
    } catch (error) {
      logger.exception('courrierService.updateCourrier - Exception', error);
      return { success: false, error: 'Erreur lors de la mise à jour' };
    }
  },
  updateHistorique: async (id: number, observation: string): Promise<Courrier> => {
   try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/historique/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          observation: observation,
        }),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la mise à jour');
      }
      
      const json = await res.json();
      return json.data as Courrier;
    } catch (error) {
      logger.exception('courrierService.updateHistorique - Exception', error);
      throw error;
    }
  },
  getStatistique: async (dateDebut: string, dateFin: string): Promise<Statistique> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/statistique?dateDebut=${dateDebut}&dateFin=${dateFin}`);
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la récupération des statistiques');
      }
      
      const json = await res.json();
      return json.data;
    } catch (error) {
      logger.exception('courrierService.getStatistique - Exception', error);
      throw error;
    }
  },
  getNombreNonTraite: async (): Promise<Statistique> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/nonTraite`);
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la récupération des nombres courrier non traités');
      }
      
      const json = await res.json();
      return json.data;
    } catch (error) {
      logger.exception('courrierService.getNonTraite - Exception', error);
      throw error;
    }
  },
  deleteCourrier: async (id: number): Promise<void> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la suppression');
      }
    } catch (error) {
      logger.exception('courrierService.deleteCourrier - Exception', error);
      throw error;
    }
  },
  updateHistoriqueLibelle: async (id: number, libelleId: number | null): Promise<Courrier> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/courriers/historiqueLibelle/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idLibelle: libelleId,
        }),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la mise à jour');
      }
      
      const json = await res.json();
      return json.data as Courrier;
    } catch (error) {
      logger.exception('courrierService.updateHistoriqueLibelle - Exception', error);
      throw error;
    }
  },

};
