'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Libelle } from '../types/libelle';
import LibelleForm from '../components/LibelleForm';
import LibelleList from '../components/LibelleList';
import { useLibelles } from '@/context/LibelleContext';
export default function LibellesPage() {
  const {
    libelles,
    loading,
    error,
    fetchLibellesOnce,
    creerLibelle,
    modifierLibelle,
    supprimerLibelle,
  } = useLibelles();

  const [editingLibelle, setEditingLibelle] = useState<Libelle | null>(null);

  // Ne fera l'appel GET qu'une seule fois si pas encore chargé
  useEffect(() => {
    fetchLibellesOnce();
  }, [fetchLibellesOnce]);

  const handleSave = async (name: string, id?: number) => {
    try {
      if (id) {
        const updated = await modifierLibelle(id, { name });
        toast.success(`Libellé "${updated.name}" modifié avec succès !`);
        setEditingLibelle(null);
      } else {
        const created = await creerLibelle({ name });
        toast.success(`Libellé "${created.name}" créé avec succès !`);
      }
      // Plus besoin de fetchLibelles() ici : le contexte a déjà mis à jour la liste
    } catch (err) {
      toast.error(
        "Erreur lors de l'enregistrement : " + (err as Error).message
      );
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await supprimerLibelle(id);
      if (editingLibelle?.id === id) {
        setEditingLibelle(null);
      }
      toast.success('Libellé supprimé avec succès !');
    } catch (err) {
      toast.error(
        'Erreur lors de la suppression : ' + (err as Error).message
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="mb-10 text-center">
        <h1 className="text-2xl font-black text-foreground uppercase tracking-tight">
          Gestion des Libellés
        </h1>

        <p className="text-muted-foreground mt-2 text-sm">
          Ajoutez, modifiez et supprimez vos libellés
        </p>
        <div className="h-1 w-12 bg-blue-600 mx-auto mt-6 rounded-full" />
      </div>

      <div className="bg-card border border-border rounded-3xl shadow-xl p-8 md:p-12 overflow-hidden relative space-y-10">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 bg-primary/10 rounded-full blur-3xl opacity-50" />

        <LibelleForm
          editingLibelle={editingLibelle}
          loading={loading}
          onSubmit={handleSave}
          onCancelEdit={() => setEditingLibelle(null)}
        />

        <div className="border-t border-border pt-8 relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-muted-foreground uppercase tracking-widest ml-1">
              Liste des libellés ({libelles.length})
            </span>
          </div>

          {error && (
            <div className="p-3 text-xs font-medium text-destructive bg-destructive/10 rounded-xl">
              {error}
            </div>
          )}

          {loading && libelles.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Chargement des libellés...
            </p>
          ) : (
            <LibelleList
              libelles={libelles}
              editingId={editingLibelle?.id}
              onEdit={setEditingLibelle}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Mesupres / Rapport d&apos;Activités &copy; 2026
        </p>
      </div>
    </div>
  );
}