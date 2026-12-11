'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Mail, Lock, Share2, Clock, ShieldCheck, ArrowRight, MapPin, Search, FileText, Archive, Send, Inbox } from 'lucide-react'

// ==========================================
// 1. CONFIGURATION & DONNÉES DE L'APPLICATION
// ==========================================

const APP_CONFIG = {
  name: "Ministère de l'Enseignement Supérieur et de la recherche scientifiques",
  // subName: "Enseignement Supérieur",
  badge: "PLATEFORME OFFICIELLE",
  title: {
    depart:"e-",
    normal: "COURRIER",
    gradient: "Mesupres"
  },
  description: "Bienvenue sur e-Courrier, la plateforme numérique de suivi des courriers du MESUPRES. Consultez l'état d'avancement de vos courriers en temps réel, où que vous soyez.",
  contact: {
    email: "contact@espa-poly.mg",
    address: "Vontovorona, Antananarivo 101"
  },
  copyright: `© ${new Date().getFullYear()}`,
  paths: {
    logo: "/mesupres.jpg",
    logoFooter: "/logo-edogsanmhr.png",
    login: "/login",
    suivi: "/suivi",
    home: "/"
  },
  developer: {
    name: "DSINT-MESUPRES",
  }
}

// Liste des fonctionnalités
const FEATURES_DATA = [
  {
    icon: Clock,
    color: "text-primary",
    title: "Temps Réel",
    description: "Suivez l'état de vos courriers en temps réel par mail."
  },
  {
    icon: Lock,
    color: "text-secondary",
    title: "Sécurisé",
    description: "Vos échanges sont chiffrés et protégés."
  },
  {
    icon: Search,
    color: "text-secondary",
    title: "Recherche",
    description: "Recherchez facilement vos courriers selon vos critères."
  }
]

// ==========================================
// 2. STYLES EN LIGNE EXTRAITS (Pour un JSX propre)
// ==========================================

const BUTTON_STYLES = {
  navLogin: {
    backgroundColor: 'var(--primary)',
    color: '#ffffff',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: 'var(--primary)',
    padding: '12px 24px',
    borderRadius: '9999px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 6px -1px rgba(30, 64, 175, 0.2), 0 2px 4px -1px rgba(30, 64, 175, 0.1)',
    transition: 'all 0.2s'
  } as React.CSSProperties,

  heroPrimary: {
    backgroundColor: 'var(--primary)',
    color: '#ffffff',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: 'var(--primary)',
    padding: '16px 32px',
    borderRadius: '9999px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(30, 64, 175, 0.4), 0 4px 6px -2px rgba(30, 64, 175, 0.2)',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  } as React.CSSProperties,

  heroSecondary: {
    backgroundColor: 'transparent',
    color: 'var(--secondary)',
    borderColor: 'var(--secondary)',
    borderWidth: '2px',
    borderStyle: 'solid',
    padding: '16px 32px',
    borderRadius: '9999px',
    fontSize: '18px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 10px 15px -3px rgba(243, 244, 250, 0.4), 0 4px 6px -2px rgba(30, 64, 175, 0.2)',
    gap: '8px',
    width: '100%'
  } as React.CSSProperties
}

// ==========================================
// 3. COMPOSANT PRINCIPAL
// ==========================================

export default function Home() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const logoSrc = mounted && theme === 'dark' ? '/mesupresSombre.jpg' : '/mesupres.jpg'

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 selection:bg-primary/30">
      
      {/* --- NAVIGATION --- */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border backdrop-blur-md sticky top-0 z-50 bg-background/80">
        {/* <Link href={APP_CONFIG.paths.home} className="flex items-center gap-4 group">
          <div className="flex flex-col">
            <span className="text-2xl font-bold tracking-tight text-foreground leading-none group-hover:text-primary transition-colors">
              {APP_CONFIG.name}
            </span>
            <span className="text-[10px] uppercase tracking-tighter text-muted-foreground font-medium mt-1">
              {APP_CONFIG.badge}
            </span>
          </div>
        </Link> */}
          <div className="relative w-20 h-20">
            <div className="relative w-20 h-20">
              <Image
                src={logoSrc}
                alt="MESUPRES"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </div>

        <div className="flex items-center gap-4 ml-auto">
          <Link href={APP_CONFIG.paths.login}>
            <button
              style={BUTTON_STYLES.navLogin}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Se connecter
            </button>
          </Link>
        </div>
      </nav>
      <main>
        {/* --- HERO SECTION --- */}
        <section className="px-6 py-24 text-center max-w-5xl mx-auto relative overflow-hidden border-2 border-primary/20 rounded-3xl bg-gradient-to-br from-card via-card/80 to-primary/5 backdrop-blur-md shadow-2xl shadow-primary/10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />
          
          {/* Icônes décoratives pour la gestion de courrier */}
          <FileText className="absolute top-8 left-8 w-10 h-10 text-primary/15 -rotate-12" />
          <Archive className="absolute top-8 right-8 w-10 h-10 text-primary/15 rotate-12" />
          <Send className="absolute bottom-8 left-8 w-10 h-10 text-primary/15 rotate-12" />
          <Inbox className="absolute bottom-8 right-8 w-10 h-10 text-primary/15 -rotate-12" />
          <Mail className="absolute top-1/2 left-4 w-8 h-8 text-primary/10 -rotate-6" />
          <Clock className="absolute top-1/2 right-4 w-8 h-8 text-primary/10 rotate-6" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-8 animate-pulse">
            <ShieldCheck className="w-3 h-3" />
            {APP_CONFIG.badge}
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-8 leading-[1.1] tracking-tighter">
            <span className="text-red-600">{APP_CONFIG.title.depart}</span>
            {APP_CONFIG.title.normal} <br />
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            {APP_CONFIG.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* <Link href={APP_CONFIG.paths.login}>
              <button
                style={BUTTON_STYLES.heroPrimary}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)'
                  e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(30, 58, 138, 0.4), 0 10px 10px -5px rgba(30, 58, 138, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(30, 64, 175, 0.4), 0 4px 6px -2px rgba(30, 64, 175, 0.2)'
                }}
              >
                Commencer maintenant
                <ArrowRight className="w-5 h-5 transition-transform" />
              </button>
            </Link> */}

            <Link href={APP_CONFIG.paths.suivi} className="w-full sm:w-auto">
              <button
                style={BUTTON_STYLES.heroSecondary}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <Search className="w-5 h-5 text-muted-foreground" />
                Suivre un courrier
              </button>
            </Link>
          </div>
        </section>

        {/* --- FEATURES SECTION --- */}
        <section className="px-6 py-24 bg-card/30 border-y border-border relative">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-16 italic">
              Fonctionnalités Principales
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mx-auto max-w-6xl">
              {FEATURES_DATA.map((feature, index) => (
                <FeatureCard 
                  key={index}
                  icon={<feature.icon className={`w-8 h-8 ${feature.color}`} />}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-border bg-card/40 px-6 py-6">
          
          {/* Logo & Description */}
          
        {/* Barre Copyright */}
        <div className="relative max-w-6xl mx-auto">
          <p className="text-center text-[10px] font-medium tracking-[0.2em] uppercase px-4">
            <span className="text-muted-foreground">{APP_CONFIG.copyright}</span>
            <span className="mx-2 text-muted-foreground">•</span>
            <span className="text-amber-600">{APP_CONFIG.developer.name}</span>
          </p>

          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <img
              src={APP_CONFIG.paths.logoFooter}
              alt="EDOGSANMHR"
              className="h-3 w-auto opacity-80 hover:opacity-100 transition duration-300"
            />
          </div>
        </div>
      </footer>
    </div>
  )
}

// Component de carte réutilisable
function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-8 bg-card/50 rounded-3xl border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden">
      <div className="mb-6 p-4 bg-background w-fit mx-auto rounded-2xl shadow-inner border border-border/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
        {icon}
      </div>
      <h3 className="font-bold text-xl text-foreground mb-3 tracking-tight">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  )
}