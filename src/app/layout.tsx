import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { NotificationDisplay } from '@/features/notifications/components/NotificationDisplay'
import { ThemePresetProvider } from '@/features/theme/components/ThemePresetProvider'
import { EntitesProvider } from '@/features/courriers/contexts/EntitesContext'
import { RoleProvider } from '@/features/config/contexts/RoleContext'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono',
});

// 1. Correction : On sépare le Viewport des Metadata
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }, // Ton fond Midnight
  ],
}

export const metadata: Metadata = {
  title: 'e-Courrier MESUPRES',
  description: 'Plateforme de gestion de courrier sécurisée avec envoi de pièces jointes, dossiers personnalisés et notifications temps réel.',
  generator: 'edodrandria',
  verification: {
    google: '-qS3nddkHavmqbRTz9Ry6UwdOh1a5sz_avPIOBw4anA',
  },
  // icons: {
  //   icon: [
  //     {
  //       url: '/icon-light-32x32.png',
  //       media: '(prefers-color-scheme: light)',
  //     },
  //     {
  //       url: '/icon-dark-32x32.png',
  //       media: '(prefers-color-scheme: dark)',
  //     },
  //     {
  //       url: '/icon.svg',
  //       type: 'image/svg+xml',
  //     },
  //   ],
  //   apple: '/apple-icon.png',
  // },
   icons: {
    icon: [
      {
        url: '/mesupres.jpg',
        type: 'image/jpeg',
        sizes: '32x32', // Pour l'onglet du navigateur
      },
      {
        url: '/mesupres.jpg',
        type: 'image/jpeg',
        sizes: '192x192', // Pour les raccourcis mobiles Android
      },
    ],
    apple: [
      {
        url: '/mesupres.jpg',
        type: 'image/jpeg',
        sizes: '180x180', // Pour les appareils Apple (iPhone / iPad)
      },
    ],
  },
  keywords: ['email', 'courrier', 'gestion', 'pièces jointes', 'collaboratif'],
}

// Composant interne pour utiliser le hook
function NotificationWrapper() {
  return <NotificationDisplay />
}
import { Toaster } from "@/components/ui/sonner" // ou le bon chemin
import { EmployeurProvider } from '@/features/courriers/contexts/EmployeursContext'
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <RoleProvider>
          <EmployeurProvider>
            <EntitesProvider>
              <ThemePresetProvider>
                <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
                  {children}
                  <NotificationWrapper />
                  <Toaster position="top-right" richColors />
                </ThemeProvider>
              </ThemePresetProvider>
            </EntitesProvider>
          </EmployeurProvider>
        </RoleProvider>
      </body>
    </html>
  )
}