import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fontes, tamanhoFluido, tema } from '@/constants/theme';
import { foto, perfil } from '@/content/perfil';

/** Mostra a foto ou, enquanto ela não existe, as iniciais. */
export function Retrato() {
  return (
    <View style={[estilos.quadro, { backgroundColor: tema.azul }]}>
      {foto ? (
        <Image source={foto} alt={perfil.nome} contentFit="cover" style={{ width: '100%', height: '100%' }} />
      ) : (
        <Text aria-hidden style={estilos.iniciais}>
          LM
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  quadro: {
    width: tamanhoFluido(200, 25, 320),
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iniciais: { fontFamily: Fontes.titulo, fontSize: tamanhoFluido(80, 10, 128), lineHeight: tamanhoFluido(94, 11.7, 150), color: tema.tinta },
});
