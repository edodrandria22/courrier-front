'use client';

import { useState, useCallback } from 'react';
import { Libelle, LibellePayload } from '../types/libelle';
import { libelleService } from '../services/libelleService';

export const useLibelles = () => {
  const [libelles, setLibelles] = useState<Libelle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLibelles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await libelleService.getLibelles();
      setLibelles(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les libellés');
    } finally {
      setLoading(false);
    }
  }, []);

  const creerLibelle = useCallback(
    async (payload: LibellePayload): Promise<Libelle> => {
      setLoading(true);
      setError(null);
      try {
        const created = await libelleService.createLibelle(payload);
        setLibelles((prev) => [...prev, created]);
        return created;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Impossible de créer le libellé';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const modifierLibelle = useCallback(
    async (id: number, payload: LibellePayload): Promise<Libelle> => {
      setLoading(true);
      setError(null);
      try {
        const updated = await libelleService.updateLibelle(id, payload);
        setLibelles((prev) => prev.map((item) => (item.id === id ? updated : item)));
        return updated;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Impossible de modifier le libellé';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const supprimerLibelle = useCallback(
    async (id: number): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        await libelleService.deleteLibelle(id);
        setLibelles((prev) => prev.filter((item) => item.id !== id));
        return true;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Impossible de supprimer le libellé';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    libelles,
    loading,
    error,
    fetchLibelles,
    creerLibelle,
    modifierLibelle,
    supprimerLibelle,
  };
};