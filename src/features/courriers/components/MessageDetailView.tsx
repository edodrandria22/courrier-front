'use client'

import { 
  ArrowLeft, ArrowRight, Paperclip, CheckCircle2, MapPin, 
  MessageSquare, User, Lock, Loader2, Pause, Play
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Courrier, MessageCourrier } from '../types/courrier'
import { cn } from '@/lib/utils'
import { TransfererDialog } from '@/features/messages/components/TransfererDialog'
import { useMessagePermissions } from '@/hooks/useMessagePermissions'
import { PieceJointeCard } from './PieceJointeCard'
import { useMessages } from '@/features/messages/hooks/useMessages'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { ConfirmDialog } from '@/features/common/components/ui/ConfirmDialog'
interface Props {
  courrier: Courrier
  message: MessageCourrier
  messages: MessageCourrier[]
  currentUserId: string | null
  onBack: () => void
  onMessageRead?: (id: number) => void
  onCloture: (id: number) => Promise<void>
  onTransferSuccess?: () => void
  onAttenteChange?: (isAttenteAt: string | null) => void
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const initials = (nom: string, prenom?: string) => {
  const first = prenom?.trim().charAt(0) || '';
  const last = nom?.trim().charAt(0) || '';
  const res = (first + last).toUpperCase();
  return res || '?';
};

export const MessageDetailView = ({ courrier, message, messages, currentUserId, onBack, onMessageRead, onCloture, onTransferSuccess, onAttenteChange }: Props) => {
  const { canTransfer, isLastMessage, isDestinataireOf } = useMessagePermissions(messages, currentUserId);
  const isDestinataire = isDestinataireOf(message);
  // const { marquerLu, marquerNonLu, loading } = useMessages();
  const { loading , recupererExterne, marquerAttente } = useMessages();
  // const hasMarkedRef = useRef(false);
  const isConfidentiel = courrier.isConfidentiel; // Vérification de la confidentialité
  const router = useRouter();
  const isValidExterne = message.destinataire.id === 2 && isLastMessage(message);
  const [userToDelete, setUserToDelete] = useState<String | null>(null);

  // const handleMarkAsUnread = async () => {
  //   const result = await marquerNonLu(message.id);
  //   if (result.success) {
  //     if (onMessageRead) onMessageRead(0);
  //     onBack();
  //   }
  // };

  const [loadingCloturer, setLoadingCloturer] = useState(false);
  const [loadingRecuperer, setLoadingRecuperer] = useState(false);
  const [recupererSuccess, setRecupererSuccess] = useState(false);

  // Attente du message
  const [attenteOverride, setAttenteOverride] = useState<string | null | undefined>(undefined)
  const [loadingAttente, setLoadingAttente] = useState(false)
  const [attenteDialogOpen, setAttenteDialogOpen] = useState(false)
  const isEnAttente =
    attenteOverride !== undefined ? !!attenteOverride : !!message.isAttenteAt

  const toggleAttente = async () => {
    if (!message.id) return
    setLoadingAttente(true)
    try {
      const result = await marquerAttente(Number(message.id))
      const attenteAt = result.isAttenteAt !== undefined
        ? result.isAttenteAt
        : isEnAttente ? null : new Date().toISOString()
      setAttenteOverride(attenteAt)
      message.isAttenteAt = attenteAt
      onAttenteChange?.(attenteAt)
      toast.success(attenteAt ? 'Courrier mis en attente' : 'Attente annulée')
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err)
      toast.error(errMsg)
    } finally {
      setLoadingAttente(false)
    }
  }

  const recupererExterneCourrier = async () => {
    if (!message.id) return;
    
    setLoadingRecuperer(true);
    
    try {
      const result = await recupererExterne(message.id);
      if (!result.success) {
        toast.error(result.error ?? 'Erreur lors du transfert');
        return;
      }
      
      setRecupererSuccess(true);
      
      // Attendre 1 seconde avant de naviguer
      setTimeout(() => {
        router.push(`/message/courrier/receive`);
      }, 1000);
    } catch (error) {
      setLoadingRecuperer(false);
      toast.error("Erreur lors de la récupération");
    }
  };
  
  const cloturer = async () => {
    setLoadingCloturer(true);
    
    try {
      await onCloture(courrier.id || 0);
    } catch (error) {
      toast.error("Erreur lors de la clôture");
    } finally {
      setLoadingCloturer(false);
    }
  };
  const onSuccessTransfere = () => {
    if (onTransferSuccess) {
      onTransferSuccess();
    } 
    router.push('/message/courrier/send');
    
  }
  // useEffect(() => {
  //   if (isDestinataire && !message.isReadAt && !hasMarkedRef.current) {
  //     hasMarkedRef.current = true;
  //     marquerLu(message.id)
  //       .then((result) => {
  //         if (result.success && onMessageRead) {
  //           onMessageRead(message.id);
  //         }
  //       })
  //       .catch((err) => {
  //         // console.error("Erreur lors du marquage comme lu:", err);
  //       });
  //   }
  // }, [isDestinataire]);

  return (
    <Card className="border-border bg-card shadow-none md:border md:shadow-sm">

      {/* En-tête */}
      <div className="px-6 py-4 border-b border-border flex items-start gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground -ml-2 mt-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
            <p className="text-xs font-mono text-primary/70">{courrier.reference}</p>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Badge de confidentialité */}
              {isConfidentiel && (
                <Badge variant="outline" className="text-[10px] px-2 py-0 h-5 bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800 flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> Confidentiel
                </Badge>
              )}

              {message.isReadAt && (
                <Badge variant="outline" className="text-[10px] px-2 py-0 h-5 bg-emerald-500/10 text-emerald-400 border-emerald-500/20 flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Arrivée
                </Badge>
              )}

              {isEnAttente && (
                <Badge variant="outline" className="text-[10px] px-2 py-0 h-5 bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700 flex items-center gap-1">
                  <Pause className="w-2.5 h-2.5" /> En attente
                </Badge>
              )}

              {courrier.cloturePar && (
                <Badge variant="secondary" className="h-5 px-1.5 text-[10px] font-medium gap-1 bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
                  <CheckCircle2 className="w-3 h-3" />
                  Finalisé
                </Badge>
              )}
            </div>
          </div>
          
          {/* Titre stylisé en fonction de la confidentialité */}
          <h2 className={cn(
            "text-base font-bold mt-0.5 leading-tight flex items-center gap-1.5",
            isConfidentiel ? "text-amber-700 dark:text-amber-500" : "text-foreground"
          )}>
            {isConfidentiel && <Lock className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-500" />}
            {courrier.object}
          </h2>
          
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            <div className="flex items-center gap-1.5 px-2 py-1 bg-primary/5 border border-primary/10 rounded-md">
              <ArrowRight className="w-3 h-3 text-primary/70" />
              <span className="text-xs text-muted-foreground">Départ :</span>
              <span className="text-xs font-medium text-foreground">{formatDate(message.createdAt)}</span>
            </div>
            {message.isReadAt && (
              <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/5 border border-emerald-500/10 rounded-md">
                <CheckCircle2 className="w-3 h-3 text-emerald-500/70" />
                <span className="text-xs text-muted-foreground">Arrivée :</span>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{formatDate(message.isReadAt)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">

        {/* Expéditeur → Destinataire */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <User className="w-3.5 h-3.5 text-muted-foreground" />
            Transfert
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3 p-4 bg-muted/20 border border-border rounded-xl">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {/* <Avatar className="h-9 w-9 border border-border shrink-0">
                <AvatarFallback className="bg-muted/30 text-primary text-xs font-bold">
                  {initials(message.expediteur?.nom || '')}
                </AvatarFallback>
              </Avatar> */}
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground">{message.expediteur?.nom}</p>
                {/* {message.expediteur?.adresse && (
                  <p className="text-[10px] text-muted-foreground/70 flex items-center gap-1 truncate">
                    <MapPin className="w-2.5 h-2.5 shrink-0" /> {message.expediteur?.adresse}
                  </p>
                )} */}
              </div>
            </div>

            <ArrowRight className="w-4 h-4 text-muted-foreground/50 shrink-0" />

            <div className={cn('flex items-center gap-2 flex-1 min-w-0 justify-end', message.dateValidation ? 'text-emerald-400' : 'text-primary')}>
              <div className="min-w-0 text-right">
                <p className="text-xs font-bold">{message.destinataire.nom}</p>
                {/* {message.destinataire.adresse && (
                  <p className="text-[10px] text-muted-foreground/70 flex items-center gap-1 justify-end truncate">
                    <MapPin className="w-2.5 h-2.5 shrink-0" /> {message.destinataire.adresse}
                  </p>
                )} */}
              </div>
              {/* <Avatar className="h-9 w-9 border border-current/20 shrink-0">
                <AvatarFallback className={cn('text-xs font-bold bg-current/10')}>
                  {initials(message.destinataire.nom)}
                </AvatarFallback>
              </Avatar> */}
            </div>
          </div>
        </div>

        {/* Contenu du message */}
        {/* <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
            Observation
          </label>
          <div className="p-4 bg-background/50 border border-border rounded-xl text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap min-h-[100px]">
            {message.observation || <span className="text-muted-foreground/50 italic">Aucun commentaire</span>}
          </div>
        </div> */}

        {/* Pièces jointes */}
        {message.fichiers.length > 0 && (
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Paperclip className="w-3.5 h-3.5 text-muted-foreground" />
              Pièces jointes
              <span className="text-xs font-normal text-muted-foreground">({message.fichiers.length})</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {message.fichiers.map((pj) => (
                <PieceJointeCard key={pj.id} pj={pj} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-t border-border flex flex-wrap items-center justify-between gap-3 bg-muted/10 rounded-b-xl">
        <Button onClick={onBack} variant="outline" className="border-border hover:bg-accent text-xs shrink-0">
          Retour aux transferts
        </Button>
        
        {isValidExterne && !recupererSuccess && (
          <Button 
            onClick={recupererExterneCourrier} 
            disabled={loadingRecuperer} 
            variant="outline" 
            className="border-border hover:bg-accent text-xs shrink-0 ml-auto flex items-center gap-2"
          >
            {loadingRecuperer ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Récupération...
              </>
            ) : (
              'Retourner l\'externe'
            )}
          </Button>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {/* {message.isReadAt && isDestinataire && isLastMessage(message) && !courrier.cloturePar && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAsUnread}
              disabled={loading}
              className="text-xs border-amber-500/30 text-amber-600 hover:bg-amber-500/10"
            >
              Marquer comme non lu
            </Button>
          )} */}
          
          {canTransfer && isLastMessage(message) && !courrier.cloturePar && message.isReadAt && (
            <>
              {!isEnAttente && (
                <>
                  <TransfererDialog messageId={message.id} onSuccess={onSuccessTransfere} />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setUserToDelete("String")}
                    disabled={loadingCloturer}
                    className="text-xs border-amber-500/30 text-amber-600 hover:bg-amber-500/10 gap-1.5"
                  >
                    {loadingCloturer ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Clôture en cours...
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        Clôturer
                      </>
                    )}
                  </Button>
                </>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAttenteDialogOpen(true)}
                disabled={loadingAttente}
                className={cn(
                  "text-xs gap-1.5",
                  isEnAttente
                    ? "border-amber-500/40 text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                    : "border-slate-400/30 text-slate-600 hover:bg-slate-500/10 dark:text-slate-400"
                )}
              >
                {loadingAttente ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : isEnAttente ? (
                  <Play className="w-3.5 h-3.5" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
                {isEnAttente ? 'Annuler attente' : 'Mettre en attente'}
              </Button>
              <ConfirmDialog
                  open={!!userToDelete}
                  title="Cloturation du courrier"
                  description={
                    userToDelete
                    ? "Êtes-vous sûre de clôturer ?"
                    : ""
                  }
                  confirmLabel="Oui"
                  cancelLabel="Non"
                  isLoading={loadingCloturer}
                  onConfirm={cloturer}
                  onCancel={() => setUserToDelete(null)}
                />
              <ConfirmDialog
                open={attenteDialogOpen}
                title={isEnAttente ? "Annuler l'attente" : 'Mettre en attente'}
                description={
                  isEnAttente
                    ? "Êtes-vous sûr de vouloir annuler l'attente de ce courrier ?"
                    : "Êtes-vous sûr de vouloir mettre ce courrier en attente ?"
                }
                confirmLabel={isEnAttente ? 'Oui, annuler' : 'Oui, mettre en attente'}
                cancelLabel="Non"
                isLoading={loadingAttente}
                onConfirm={async () => {
                  await toggleAttente()
                  setAttenteDialogOpen(false)
                }}
                onCancel={() => setAttenteDialogOpen(false)}
              />
            </>
          )}
        </div>
      </div>

    </Card>
  )
}