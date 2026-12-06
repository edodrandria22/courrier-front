'use client';

import { useState } from 'react';
import { Libelle } from '@/features/libelles/types/libelle';
import { ConfirmDialog } from '@/features/common/components/ui/ConfirmDialog';

interface LibelleListProps {
  libelles: Libelle[];
  editingId?: number | null;
  onEdit: (libelle: Libelle) => void;
  onDelete: (id: number) => Promise<void>;
}

export default function LibelleList({
  libelles,
  editingId,
  onEdit,
  onDelete,
}: LibelleListProps) {
  const [libelleToDelete, setLibelleToDelete] = useState<Libelle | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!libelleToDelete) return;
    setIsDeleting(true);
    try {
      await onDelete(libelleToDelete.id);
      setLibelleToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      {libelles.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground bg-muted/50 rounded-2xl">
          Aucun libellé trouvé. Créez-en un ci-dessus.
        </p>
      ) : (
        <ul className="divide-y divide-border border border-border rounded-2xl overflow-hidden bg-background/50">
      {libelles.map((item) => {
        const isEditing = editingId === item.id;
        return (
          <li
            key={item.id}
            className={`flex items-center justify-between p-4 transition-colors ${
              isEditing ? 'bg-primary/5' : 'hover:bg-muted/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-muted-foreground bg-muted px-2.5 py-1 rounded-lg">
                #{item.id}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {item.name}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onEdit(item)}
                className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-colors"
              >
                Modifier
              </button>
              <button
                type="button"
                onClick={() => setLibelleToDelete(item)}
                className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider bg-destructive/10 text-destructive rounded-xl hover:bg-destructive/20 transition-colors"
              >
                Supprimer
              </button>
            </div>
          </li>
        );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={!!libelleToDelete}
        title="Supprimer le libellé"
        description={
          libelleToDelete
            ? `Êtes-vous sûr de vouloir supprimer le libellé "${libelleToDelete.name}" ? Cette action est irréversible.`
            : ''
        }
        confirmLabel="Supprimer"
        cancelLabel="Annuler"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setLibelleToDelete(null)}
      />
    </>
  );
}