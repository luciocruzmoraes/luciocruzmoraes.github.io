import '@/global.css';

import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { InstrumentSans_400Regular } from '@expo-google-fonts/instrument-sans/400Regular';
import { InstrumentSans_500Medium } from '@expo-google-fonts/instrument-sans/500Medium';
import { InstrumentSans_600SemiBold } from '@expo-google-fonts/instrument-sans/600SemiBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';

import { tema } from '@/constants/theme';
import { ProvedorDeIdioma } from '@/content/idioma';

export default function RootLayout() {
  const [carregou, erro] = useFonts({
    BricolageGrotesque_700Bold,
    InstrumentSans_400Regular,
    InstrumentSans_500Medium,
    InstrumentSans_600SemiBold,
  });

  // No site, o texto aparece logo com a fonte do sistema. No app, espera as fontes.
  if (Platform.OS !== 'web' && !carregou && !erro) return null;

  return (
    <ProvedorDeIdioma>
      <StatusBar style="light" />
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: tema.fundo } }}
      />
    </ProvedorDeIdioma>
  );
}
