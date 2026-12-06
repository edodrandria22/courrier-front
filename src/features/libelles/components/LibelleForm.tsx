'use client';

import React, { useState, useEffect } from 'react';
import { Libelle } from '@/features/libelles/types/libelle';

interface LibelleFormProps {
  editingLibelle: Libelle | null;
  loading?: boolean;
  onSubmit: (name: string, id?: number) => Promise<void>;
  onCancelEdit: () => void;
}

export default function LibelleForm({
  editingLibelle,
  loading = false,
  onSubmit,
  onCancelEdit,
}: LibelleFormProps) {
  const [name, setName] = useState('');

  useEffect(() => {
    setName(editingLibelle ? editingLibelle.name : '');
  }, [editingLibelle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    await onSubmit(name.trim(), editingLibelle?.id);
    if (!editingLibelle) {
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
      <div className="space-y-2">
        <label
          htmlFor="libelle-name"
          className="text-[11px] font-black text-muted-foreground uppercase tracking-widest ml-1 block"
        >
          {editingLibelle
            ? `Modifier le libellé #${editingLibelle.id}`
            : 'Nouveau libellé'}
        </label>
        <div className="relative group">
          <input
            id="libelle-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Entrer le nom du libellé"
            required
            disabled={loading}
            className="w-full bg-muted/50 border-2 border-transparent focus:border-primary/20 focus:bg-background rounded-2xl px-5 py-4 text-sm transition-all duration-300 outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className={`flex-1 py-5 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-lg ${
            loading || !name.trim()
              ? 'bg-muted text-secondary-foreground cursor-not-allowed shadow-none'
              : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-1 active:scale-95 text-white'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Enregistrement...</span>
            </div>
          ) : editingLibelle ? (
            'Modifier le libellé'
          ) : (
            'Enregistrer le libellé'
          )}
        </button>

        {editingLibelle && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={loading}
            className="px-6 py-5 rounded-2xl text-xs font-black uppercase tracking-[0.15em] bg-muted text-foreground hover:bg-muted/80 transition-all duration-300"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}