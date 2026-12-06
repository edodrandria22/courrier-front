'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { useFetchAuth } from '@/hooks/useFetchAuth';
import { Libelle, LibellePayload } from '@/features/libelles/types/libelle';
import { libelleService } from '@/features/libelles/services/libelleService';

interface LibellesContextType {
  libelles: Libelle[];
  loading: boolean;
  error: string | null;
  fetchLibellesOnce: (force?: boolean) => Promise<void>;
  creerLibelle: (payload: LibellePayload) => Promise<Libelle>;
  modifierLibelle: (id: number, payload: LibellePayload) => Promise<Libelle>;
  supprimerLibelle: (id: number) => Promise<boolean>;
  resetLibelles: () => void;
}

const LibellesContext = createContext<LibellesContextType | undefined>(undefined);

interface LibellesProviderProps {
  children: React.ReactNode;
  isAuthenticated?: boolean; // Passe l'état de connexion si disponible (ex: !!user)
  userId?: string | number | null; // Permet de recharger si un autre compte se connecte
}

export function LibellesProvider({
  children,
  isAuthenticated = true,
  userId = null,
}: LibellesProviderProps) {
  const fetchAuth = useFetchAuth();

  const [libelles, setLibelles] = useState<Libelle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Garantit qu'on ne lance le GET qu'une seule fois après connexion
  const hasFetchedRef = useRef(false);
  const isFetchingRef = useRef(false);
  const prevUserIdRef = useRef<string | number | null>(userId);

  const resetLibelles = useCallback(() => {
    hasFetchedRef.current = false;
    isFetchingRef.current = false;
    setLibelles([]);
    setError(null);
  }, []);

  // Si l'utilisateur change (nouveau login), on réinitialise le drapeau
  useEffect(() => {
    if (prevUserIdRef.current !== userId) {
      prevUserIdRef.current = userId;
      resetLibelles();
    }
  }, [userId, resetLibelles]);

  const fetchLibellesOnce = useCallback(
    async (force = false) => {
      if (!isAuthenticated) return;
      if (!force && (hasFetchedRef.current || isFetchingRef.current)) {
        return;
      }

      isFetchingRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const data = await libelleService.getLibelles();
        setLibelles(data);
        hasFetchedRef.current = true;
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : 'Impossible de charger les libellés'
        );
      } finally {
        isFetchingRef.current = false;
        setLoading(false);
      }
    },
    [fetchAuth, isAuthenticated]
  );

  // Chargement unique dès que l'utilisateur est authentifié
  useEffect(() => {
    if (isAuthenticated && !hasFetchedRef.current) {
      fetchLibellesOnce();
    }
  }, [isAuthenticated, fetchLibellesOnce]);

  const creerLibelle = useCallback(
    async (payload: LibellePayload): Promise<Libelle> => {
      setLoading(true);
      setError(null);
      try {
        const created = await libelleService.createLibelle(payload);
        // Mise à jour directe sans refaire un GET inutile
        setLibelles((prev) => [...prev, created]);
        hasFetchedRef.current = true;
        return created;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Impossible de créer le libellé';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAuth]
  );

  const modifierLibelle = useCallback(
    async (id: number, payload: LibellePayload): Promise<Libelle> => {
      setLoading(true);
      setError(null);
      try {
        const updated = await libelleService.updateLibelle(id, payload);
        setLibelles((prev) =>
          prev.map((item) => (item.id === id ? updated : item))
        );
        hasFetchedRef.current = true;
        return updated;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Impossible de modifier le libellé';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAuth]
  );

  const supprimerLibelle = useCallback(
    async (id: number): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        await libelleService.deleteLibelle(id);
        setLibelles((prev) => prev.filter((item) => item.id !== id));
        hasFetchedRef.current = true;
        return true;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Impossible de supprimer le libellé';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAuth]
  );

  return (
    <LibellesContext.Provider
      value={{
        libelles,
        loading,
        error,
        fetchLibellesOnce,
        creerLibelle,
        modifierLibelle,
        supprimerLibelle,
        resetLibelles,
      }}
    >
      {children}
    </LibellesContext.Provider>
  );
}

export function useLibelles() {
  const context = useContext(LibellesContext);
  if (!context) {
    throw new Error('useLibelles doit être utilisé à l’intérieur de LibellesProvider');
  }
  return context;
}