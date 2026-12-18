import {
  Anchor,
  Building,
  Building2,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Plane,
  Sprout,
  Trees,
  Warehouse,
  Waves,
} from 'lucide-react';
import { useState } from 'react';
import { PbtIconKey } from '../types/tittle';

interface PbtIconProps {
  iconKey: PbtIconKey;
  kod?: string;
  className?: string;
}

const PBT_LOGO_MAP: Record<string, { src: string; alt: string }> = {
  MBSA: {
    src: '/assets/aistudio/image_1722471a.png',
    alt: 'Logo Majlis Bandaraya Shah Alam (MBSA)',
  },
  MBPJ: {
    src: '/assets/aistudio/image_8d872ab0.png',
    alt: 'Logo Majlis Bandaraya Petaling Jaya (MBPJ)',
  },
  MBSJ: {
    src: '/assets/aistudio/image_mbsj_logo.png',
    alt: 'Logo Majlis Bandaraya Subang Jaya (MBSJ)',
  },
  MPKj: {
    src: '/assets/aistudio/image_mpkj_logo.png',
    alt: 'Logo Majlis Perbandaran Kajang (MPKj)',
  },
  MBDK: {
    src: '/assets/aistudio/image_mbdk_logo.png',
    alt: 'Logo Majlis Bandaraya Diraja Klang (MBDK)',
  },
  MPSepang: {
    src: '/assets/aistudio/image_mpsepang_logo.png',
    alt: 'Logo Majlis Perbandaran Sepang (MPSepang)',
  },
  MPAJ: {
    src: '/assets/aistudio/image_mpaj_logo.png',
    alt: 'Logo Majlis Perbandaran Ampang Jaya (MPAJ)',
  },
  MPKL: {
    src: '/assets/aistudio/image_mpkl_logo.png',
    alt: 'Logo Majlis Perbandaran Kuala Langat (MPKL)',
  },
  MPKS: {
    src: '/assets/aistudio/image_mpks_logo.png',
    alt: 'Logo Majlis Perbandaran Kuala Selangor (MPKS)',
  },
  MPSB: {
    src: '/assets/aistudio/image_mpsb_logo.png',
    alt: 'Logo Majlis Perbandaran Sabak Bernam (MPSB)',
  },
  MPHS: {
    src: '/assets/aistudio/image_mphs_logo.png',
    alt: 'Logo Majlis Perbandaran Hulu Selangor (MPHS)',
  },
  MPS: {
    src: '/assets/aistudio/image_2d51cdc0.png',
    alt: 'Logo Majlis Perbandaran Selayang (MPS)',
  },
};

export function hasCustomPbtLogo(kod?: string): boolean {
  return Boolean(kod && PBT_LOGO_MAP[kod]);
}

export function PbtIcon({ iconKey, kod, className = 'h-5 w-5' }: PbtIconProps) {
  const [failedLogoKey, setFailedLogoKey] = useState<string | null>(null);

  const logo = kod ? PBT_LOGO_MAP[kod] : undefined;

  if (logo && failedLogoKey !== kod) {
    return (
      <img
        src={logo.src}
        alt={logo.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailedLogoKey(kod || null)}
        className={`h-full w-full object-contain ${className}`}
      />
    );
  }

  switch (iconKey) {
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'building':
      return <Building className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'anchor':
      return <Anchor className={className} aria-hidden="true" />;
    case 'plane':
      return <Plane className={className} aria-hidden="true" />;
    case 'trees':
      return <Trees className={className} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={className} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'warehouse':
      return <Warehouse className={className} aria-hidden="true" />;
    case 'waves':
      return <Waves className={className} aria-hidden="true" />;
    case 'sprout':
      return <Sprout className={className} aria-hidden="true" />;
    default:
      return <Building2 className={className} aria-hidden="true" />;
  }
}
