import { useFocusEffect } from 'expo-router';
import { useCallback, type PropsWithChildren, type Ref } from 'react';
import { Platform, ScrollView, StyleSheet, View, type ScrollViewInstance, type StyleProp, type ViewStyle } from 'react-native';

import { LarguraMaxima, tema } from '@/constants/theme';

import { Rodape } from './rodape';

type Props = PropsWithChildren<{ titulo: string; ref?: Ref<ScrollViewInstance> }>;

/** Tela com rolagem e rodapé. O título aparece na aba do navegador. */
export function Pagina({ titulo, children, ref }: Props) {
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'web') document.title = titulo;
    }, [titulo]),
  );
  return (
    <ScrollView ref={ref} style={{ flex: 1, backgroundColor: tema.fundo }}>
      <View role="main">{children}</View>
      <Rodape />
    </ScrollView>
  );
}

/** Centraliza o conteúdo e limita a largura. */
export function Faixa({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[estilos.faixa, style]}>{children}</View>;
}

const estilos = StyleSheet.create({
  faixa: { width: '100%', maxWidth: LarguraMaxima, alignSelf: 'center', paddingHorizontal: 24 },
});
