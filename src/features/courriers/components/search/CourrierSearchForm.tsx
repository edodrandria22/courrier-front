'use client'

import { useState, useEffect } from 'react'
import { useEntites } from '@/features/courriers/contexts/EntitesContext'
import { useLibelles } from '@/context/LibelleContext'
import { CourrierSearchCriteria } from '../../types/recherche'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  RotateCcw, 
  FileText, 
  User, 
  Hash, 
  Calendar, 
  SlidersHorizontal 
} from 'lucide-react'
import EmployeurSelect from '../form/EmployeurSelect'

interface CourrierSearchFormProps {
  onSearch: (criteria: CourrierSearchCriteria) => void
  loading?: boolean
  reinitialiser?: () => void,
  initialCriteria?: CourrierSearchCriteria | null
  onCancel?: () => void;
  isListeVide?  : boolean
}


export const CourrierSearchForm = ({ onSearch, loading = false, reinitialiser, initialCriteria, onCancel, isListeVide = false }: CourrierSearchFormProps) => {
  const { entites, loading: loadingEntites } = useEntites()
  const { libelles, loading: loadingLibelles } = useLibelles()

  // 1. Définir les valeurs vides par défaut
const DEFAULT_CRITERIA: CourrierSearchCriteria = {
    reference: '',
    object: '',
    description: '',
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    matricule: undefined,
    employeur: '',
    utilisateurId: undefined,
    numero: undefined,
    dateDebut: '',
    dateFin: '',
    statut: undefined,
    isConfidentiel: undefined,
    dateMessageDebut: '',
    dateMessageFin: '',
    dateReceptionDebut: '',
    dateReceptionFin: '',
    numeroExpediteur: undefined,
    numeroDestinataire: undefined,
    bordureau:'',
    entiteId: undefined,
    libelleId: undefined
  }

  // 2. Fonction utilitaire pour assainir les critères reçus en props (remplace undefined par '')
  const sanitizeCriteria = (criteria?: CourrierSearchCriteria | null): CourrierSearchCriteria => ({
    reference: criteria?.reference ?? '',
    object: criteria?.object ?? '',
    nom: criteria?.nom ?? '',
    description: criteria?.description ?? '',
    prenom: criteria?.prenom ?? '',
    email: criteria?.email ?? '',
    telephone: criteria?.telephone ?? '',
    matricule: criteria?.matricule ,
    employeur: criteria?.employeur ?? '',
    utilisateurId: criteria?.utilisateurId,
    numero: criteria?.numero,
    dateDebut: criteria?.dateDebut ?? '',
    dateFin: criteria?.dateFin ?? '',
    statut: criteria?.statut,
    isConfidentiel: criteria?.isConfidentiel,
    dateMessageDebut: criteria?.dateMessageDebut ?? '',
    dateMessageFin: criteria?.dateMessageFin ?? '',
    dateReceptionDebut: criteria?.dateReceptionDebut ?? '',
    dateReceptionFin: criteria?.dateReceptionFin ?? '',
    numeroExpediteur: criteria?.numeroExpediteur,
    numeroDestinataire: criteria?.numeroDestinataire,
    bordureau: criteria?.bordureau ?? '',
    entiteId: criteria?.entiteId,
    libelleId: criteria?.libelleId
  })
  const [criteria, setCriteria] = useState<CourrierSearchCriteria>(() => 
  sanitizeCriteria(initialCriteria)
)

  const handleInputChange = (field: keyof CourrierSearchCriteria, value: string | number | boolean | undefined) => {
    setCriteria(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const filteredCriteria = Object.fromEntries(
      Object.entries(criteria).filter(([_, value]) =>
        value !== '' && value !== undefined && value !== null
      )
    ) as CourrierSearchCriteria

    // Convertir matricule en nombre si c'est une string
    if (typeof filteredCriteria.matricule === 'string') {
      filteredCriteria.matricule = parseInt(filteredCriteria.matricule, 10) as any
    }
    // Convertir entiteId en nombre si c'est une string
    if (typeof filteredCriteria.entiteId === 'string') {
      filteredCriteria.entiteId = parseInt(filteredCriteria.entiteId, 10) as any
    }
    // Convertir libelleId en nombre si c'est une string
    if (typeof filteredCriteria.libelleId === 'string') {
      filteredCriteria.libelleId = parseInt(filteredCriteria.libelleId, 10) as any
    }

    onSearch(filteredCriteria)
  }

  const handleReset = () => {
    // Vider complètement le formulaire
    setCriteria(DEFAULT_CRITERIA)

    if (reinitialiser) {
      reinitialiser()
    }
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-card text-card-foreground rounded-xl border border-border shadow-sm p-6 space-y-6 max-w-7xl mx-auto"
    >
      {/* En-tête */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Recherche de courriers</h2>
            <p className="text-xs text-muted-foreground">Filtrez vos courriers par critères précis</p>
          </div>
        </div>
      </div>

      {/* 1. Informations générales & Expéditeur */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          <FileText className="w-4 h-4 text-primary" />
          <span>Informations générales & Contact</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
          <div>
            <label htmlFor="search-reference" className="block text-xs font-medium mb-1.5 text-foreground">Référence</label>
            <input
              id="search-reference"
              type="text"
              value={criteria.reference}
              onChange={(e) => handleInputChange('reference', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Votre référence"
            />
          </div>

          <div>
            <label htmlFor="search-object" className="block text-xs font-medium mb-1.5 text-foreground">Objet</label>
            <input
              id="search-object"
              type="text"
              value={criteria.object}
              onChange={(e) => handleInputChange('object', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Objet de la courrier..."
            />
          </div>
          <div>
            <label htmlFor="search-description" className="block text-xs font-medium mb-1.5 text-foreground">Description</label>
            <input
              id="search-description"
              type="text"
              value={criteria.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Description de la courrier..."
            />
          </div>
          <div className="space-y-2">
                  <label htmlFor="search-entite" className="text-sm font-semibold text-foreground">Entité</label>
                  <select
                    id="search-entite"
                    value={criteria.entiteId || ''}
                    onChange={(e) => handleInputChange('entiteId', e.target.value ? parseInt(e.target.value) : undefined)}
                    className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                    disabled={loadingEntites}
                  >
                    <option value="">Tous</option>
                    {loadingEntites ? (
                      <option value="" disabled>Chargement...</option>
                    ) : (
                      entites.map((entite) => (
                        <option key={entite.id} value={entite.id}>
                          {entite.name}
                        </option>
                      ))
                    )}
                  </select>
          </div>
          <div>
            <label htmlFor="search-nom" className="block text-xs font-medium mb-1.5 text-foreground">Nom & prénom</label>
            <input
              id="search-nom"
              type="text"
              value={criteria.nom}
              onChange={(e) => handleInputChange('nom', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Votre nom et prénom"
            />
          </div>

          {/* <div>
            <label className="block text-xs font-medium mb-1.5 text-foreground">Prénom</label>
            <input
              type="text"
              value={criteria.prenom}
              onChange={(e) => handleInputChange('prenom', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="ex: Jean"
            />
          </div> */}

          <div>
            <label htmlFor="search-email" className="block text-xs font-medium mb-1.5 text-foreground">Email</label>
            <input
              id="search-email"
              type="email"
              value={criteria.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Votre mail"
            />
          </div>

          <div>
            <label htmlFor="search-telephone" className="block text-xs font-medium mb-1.5 text-foreground">Téléphone</label>
            <input
              id="search-telephone"
              type="tel"
              value={criteria.telephone}
              onChange={(e) => handleInputChange('telephone', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Votre numéro de téléphone"
            />
          </div>
          
          <div>
            <label htmlFor="search-bordureau" className="block text-xs font-medium mb-1.5 text-foreground">Bordereau d'envoi</label>
            <input
              id="search-bordureau"
              type="text"
              value={criteria.bordureau}
              onChange={(e) => handleInputChange('bordureau', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Bordereau d'envoi"
            />
          </div>

          <div>
            <label htmlFor="search-matricule" className="block text-xs font-medium mb-1.5 text-foreground">Matricule</label>
            <input
              id="search-matricule"
              type="number"
              value={criteria.matricule || ''}
              onChange={(e) => handleInputChange('matricule', e.target.value ? parseInt(e.target.value) : undefined)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Matricule"
            />
          </div>

          <div>
            <label htmlFor="search-employeur" className="block text-xs font-medium mb-1.5 text-foreground">Employeur</label>
            <EmployeurSelect
              id="search-employeur"
              value={criteria.employeur || ''}
              onChange={(value) => handleInputChange('employeur', value)}
              disabled={false}
              isRecherche={true}
            />
          </div>
          <div>
            <label htmlFor="search-libelle" className="block text-xs font-medium mb-1.5 text-foreground">Libellé</label>
            <select
              id="search-libelle"
              value={criteria.libelleId || ''}
              onChange={(e) => handleInputChange('libelleId', e.target.value ? parseInt(e.target.value) : undefined)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
              disabled={loadingLibelles}
            >
              <option value="">Tous</option>
              {loadingLibelles ? (
                <option value="" disabled>Chargement...</option>
              ) : (
                libelles.map((libelle) => (
                  <option key={libelle.id} value={libelle.id}>
                    {libelle.name}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>
      </div>

      {/* 2. Numérotation & Statuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Numéros */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <Hash className="w-4 h-4 text-primary" />
            <span>Numérotation</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-muted/30 rounded-lg border border-border/50">
            {/* <div>
              <label className="block text-xs font-medium mb-1.5 text-foreground">N° Général</label>
              <input
                type="number"
                value={criteria.numero || ''}
                onChange={(e) => handleInputChange('numero', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="10"
              />
            </div> */}
            <div>
              <label id="search-numeroExpediteur-label" className="block text-xs font-medium mb-1.5 text-foreground">N° Départ</label>
              <input
                id="search-numeroExpediteur"
                type="number"
                value={criteria.numeroExpediteur || ''}
                onChange={(e) => handleInputChange('numeroExpediteur', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Numéro de départ"
              />
            </div>
            <div>
              <label id="search-numeroDestinataire-label" className="block text-xs font-medium mb-1.5 text-foreground">N° Arrivée</label>
              <input
                id="search-numeroDestinataire"
                type="number"
                value={criteria.numeroDestinataire || ''}
                onChange={(e) => handleInputChange('numeroDestinataire', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Numéro d'arrivée"
              />
            </div>
          </div>
        </div>

        {/* Attributs / États */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            <span>Filtres d'état</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 bg-muted/30 rounded-lg border border-border/50">
            <div>
              <label htmlFor="search-statut" className="block text-xs font-medium mb-1.5 text-foreground">Statut</label>
              <select
                id="search-statut"
                value={criteria.statut || ''}
                onChange={(e) => handleInputChange('statut', e.target.value || undefined)}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Tous les statuts</option>
                <option value="en_cours">En cours</option>
                <option value="en_attente">En attente</option>
                <option value="finalise">Clôturé</option>
              </select>
            </div>

            <div>
              <label htmlFor="search-confidentialite" className="block text-xs font-medium mb-1.5 text-foreground">Confidentialité</label>
              <select
                id="search-confidentialite"
                value={criteria.isConfidentiel === undefined ? '' : String(criteria.isConfidentiel)}
                onChange={(e) => {
                  const val = e.target.value;
                  handleInputChange('isConfidentiel', val === '' ? undefined : val === 'true');
                }}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Tous</option>
                <option value="false">Non confidentiel</option>
                <option value="true">Confidentiel</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Périodes & Dates (Regroupées par intervalle) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          <Calendar className="w-4 h-4 text-primary" />
          <span>Filtres par dates</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
          {/* Période générale */}
          <div className="p-3 bg-background/60 rounded-md border border-border/60 space-y-2">
            <span className="text-xs font-medium text-muted-foreground block border-b pb-1">Date de création</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="search-dateDebut" className="block text-[11px] text-muted-foreground mb-1">Du</label>
                <input
                  id="search-dateDebut"
                  type="date"
                  value={criteria.dateDebut}
                  onChange={(e) => handleInputChange('dateDebut', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-background border border-input rounded focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="search-dateFin" className="block text-[11px] text-muted-foreground mb-1">Au</label>
                <input
                  id="search-dateFin"
                  type="date"
                  value={criteria.dateFin}
                  onChange={(e) => handleInputChange('dateFin', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-background border border-input rounded focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Date Message */}
          <div className="p-3 bg-background/60 rounded-md border border-border/60 space-y-2">
            <span className="text-xs font-medium text-muted-foreground block border-b pb-1">Date de départ</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="search-dateMessageDebut" className="block text-[11px] text-muted-foreground mb-1">Du</label>
                <input
                  id="search-dateMessageDebut"
                  type="date"
                  value={criteria.dateMessageDebut}
                  onChange={(e) => handleInputChange('dateMessageDebut', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-background border border-input rounded focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="search-dateMessageFin" className="block text-[11px] text-muted-foreground mb-1">Au</label>
                <input
                  id="search-dateMessageFin"
                  type="date"
                  value={criteria.dateMessageFin}
                  onChange={(e) => handleInputChange('dateMessageFin', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-background border border-input rounded focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Date Réception */}
          <div className="p-3 bg-background/60 rounded-md border border-border/60 space-y-2">
            <span className="text-xs font-medium text-muted-foreground block border-b pb-1">Date d'arrivée</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="search-dateReceptionDebut" className="block text-[11px] text-muted-foreground mb-1">Du</label>
                <input
                  id="search-dateReceptionDebut"
                  type="date"
                  value={criteria.dateReceptionDebut}
                  onChange={(e) => handleInputChange('dateReceptionDebut', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-background border border-input rounded focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="search-dateReceptionFin" className="block text-[11px] text-muted-foreground mb-1">Au</label>
                <input
                  id="search-dateReceptionFin"
                  type="date"
                  value={criteria.dateReceptionFin}
                  onChange={(e) => handleInputChange('dateReceptionFin', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-background border border-input rounded focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
        {onCancel && !isListeVide && (
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            className="flex items-center gap-2"
          >
            Afficher la liste
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          className="flex items-center gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Réinitialiser
        </Button>
        <Button
          type="submit"
          disabled={loading}
          style={{ color: 'white' }}
          className="flex items-center gap-2 min-w-[130px] justify-center transition-all active:scale-95"
        >
          <Search className="w-4 h-4" />
          {loading ? 'Recherche...' : 'Rechercher'}
        </Button>
      </div>
    </form>
  )
}