/**
 * VideoReview — TrustReel™ by Verified Vallarta™
 * Frontend-only version - shows coming soon message.
 */

import { Link, useSearchParams } from 'react-router-dom'
import { Camera } from 'lucide-react'
import { VVLogo } from '@/components/VVLogo'
import { useLang } from '@/context/LanguageContext'

export default function VideoReview() {
  const [params] = useSearchParams()
  const { lang } = useLang()
  const businessName = params.get('name') || (lang === 'es' ? 'este negocio' : 'this business')
  const isEs = lang === 'es'

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{ background: '#060d1a' }}>
      <Camera className="w-16 h-16 mb-6 text-vv-gold" />
      <VVLogo size={40} variant="mark" className="mb-6" />
      <h1
        className="text-2xl font-semibold mb-3"
        style={{ fontFamily: 'Cormorant Garamond, serif', color: '#f5f0e8' }}
      >
        {isEs ? `Reseña verificada de ${businessName}` : `Verified review for ${businessName}`}
      </h1>
      <p className="text-sm max-w-sm mb-6" style={{ color: 'rgba(245,240,232,0.65)' }}>
        {isEs
          ? 'Todas las reseñas de Verified Vallarta se validan en persona con nuestro equipo editorial.'
          : 'Every Verified Vallarta review is vetted in person by our local editorial team.'}
      </p>
      <Link
        to="/directory"
        className="inline-flex min-h-[44px] items-center rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest"
        style={{ background: '#c9a84c', color: '#0a1628' }}
      >
        {isEs ? 'Volver al Directorio' : 'Back to Directory'}
      </Link>
    </div>
  )
}
