import { Image, useWindowDimensions, View } from 'react-native';

const gtsLogo = require('../../../../assets/gts-academy-logo.png');
const logoAspectRatio = 4977 / 2310;

type BrandLogoProps = {
  isDesktop: boolean;
  variant?: 'header' | 'sidebar' | 'login';
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function BrandLogo({ isDesktop, variant = 'header' }: BrandLogoProps) {
  const { width } = useWindowDimensions();
  const maxWidth = variant === 'login' ? (isDesktop ? 236 : 196) : variant === 'header' ? (isDesktop ? 188 : 140) : isDesktop ? 164 : 146;
  const minWidth = variant === 'login' ? (isDesktop ? 164 : 134) : variant === 'header' ? (isDesktop ? 132 : 108) : 118;
  const ratioFactor = variant === 'login' ? (isDesktop ? 0.2 : 0.46) : variant === 'header' ? (isDesktop ? 0.14 : 0.28) : isDesktop ? 0.13 : 0.34;
  const logoWidth = Math.round(clamp(width * ratioFactor, minWidth, maxWidth));
  const logoHeight = Math.round(logoWidth / logoAspectRatio);

  return (
    <View style={{ width: logoWidth, height: logoHeight }}>
      <Image source={gtsLogo} resizeMode="contain" style={{ height: '100%', width: '100%' }} />
    </View>
  );
}