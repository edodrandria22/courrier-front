import { logger } from '@/lib/logger';
import { MessageFolder, MessageItem } from '../types/message';
import { useFetchAuth } from '@/hooks/useFetchAuth';

export const messageService = {
  getMessages: async (folder: MessageFolder = 'inbox') => {
    try {
      const res = await fetch(`/api/message?folder=${folder}`);
      
      if (!res.ok) {
        await logger.error('messageService.getMessages', res);
        throw new Error('Impossible de charger les messages');
      }
      
      const data = await res.json();
      return Array.isArray(data.data) ? data.data : [];
    } catch (error) {
      // Relance l'erreur exacte, ou la convertit en objet Error si ce n'en est pas un
      throw error instanceof Error ? error : new Error(String(error));
    }
  },

  createMessage: async (formData: FormData): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        // await logger.error('messageService.createMessage', res);
        const json = await res.json();
        // return { success: false, error: json.error ?? json.message ?? 'Erreur lors de la création' };
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la création');
      }
      
      return { success: true };
    } catch (error) {
      // Extrait le message de l'erreur interceptée
      // return { success: false, error: error instanceof Error ? error.message : String(error) };
      throw error;
    }
  },

  transfererMessage: async (formData: FormData): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/messages/transferer', {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        // await logger.error('messageService.transfererMessage', res);
        const json = await res.json();
        // return { success: false, error: json.error ?? json.message ?? 'Erreur lors du transfert' };
        throw new Error(json.error ?? json.message ?? 'Erreur lors du transfert');
      }
      
      return { success: true };
    } catch (error) {
      // return { success: false, error: error instanceof Error ? error.message : String(error) };
      throw error;
    }
  },

  marquerLu: async (id: number, numeroArrivee: number | null): Promise<{ success: boolean; error?: string }> => {
    try {
      const body: { numeroArrivee?: number } = {};

      if (numeroArrivee !== null && numeroArrivee !== undefined) {
        body.numeroArrivee = numeroArrivee;
      }

      const res = await fetch(`/api/messages/${id}/lire`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      
      if (!res.ok) {
        // await logger.error(`messageService.marquerLu(${id})`, res);
        const json = await res.json();
        // return { success: false, error: json.error ?? json.message ?? 'Erreur lors du marquage' };
        throw new Error(json.error ?? json.message ?? 'Erreur lors du marquage');
      }
      
      return { success: true };
    } catch (error) {
      // return { success: false, error: error instanceof Error ? error.message : String(error) };
      throw error;
    }
  },

  marquerNonLu: async (id: number): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`/api/messages/${id}/non-lu`, { method: 'PATCH' });
      
      if (!res.ok) {
        // await logger.error(`messageService.marquerNonLu(${id})`, res);
        const json = await res.json();
        // return { success: false, error: json.error ?? json.message ?? 'Erreur lors du marquage' };
        throw new Error(json.error ?? json.message ?? 'Erreur lors du marquage');
      }
      
      return { success: true };
    } catch (error) {
      // return { success: false, error: error instanceof Error ? error.message : String(error) };
      throw error;
    }
  },
  recupererExterne: async (id: number): Promise<{ success: boolean; error?: string }> => {
    try {
      // On crée un formulaire virtuel et on y ajoute l'ID
      const formData = new FormData();
      formData.append('id', String(id));

      const res = await fetch('/api/messages/recupererExterne', {
        method: 'POST',
        body: formData, // Pas besoin de Headers, fetch gère le multipart automatiquement
      });
      
      if (!res.ok) {
        // await logger.error('messageService.recupererExterne', res);
        const json = await res.json();
        // return { success: false, error: json.error ?? json.message ?? 'Erreur lors du transfert' };
        throw new Error(json.error ?? json.message ?? 'Erreur lors du transfert');
      }
      
      return { success: true };
    } catch (error) {
      // return { success: false, error: error instanceof Error ? error.message : String(error) };
      throw error;
    }
  },
  deleteMessage: async (id: number): Promise<void> => {
    try {
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/messages/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors de la suppression');
      }
    } catch (error) {
      logger.exception('messageService.deleteMessage - Exception', error);
      throw error;
    }
  },
  marquerAttente: async(id: number): Promise<MessageItem> =>{
    try{
      const fetchWithAuth = useFetchAuth();
      const res = await fetchWithAuth(`/api/messages/${id}/attente`, {
        method: 'PATCH',
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? json.message ?? 'Erreur lors du marquage');
      }
      const json = await res.json();
      return (json.data ?? json) as MessageItem;
    } catch (error) {
      logger.exception('messageService.marquerAttente - Exception', error);
      throw error;
    }
  }

};