import { Platform, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { Fontes, tema } from '@/constants/theme';

// No site, a barra desliza ao mudar de valor. O global.css desliga isso para quem prefere menos movimento.
const transicao = Platform.select({
  web: { transitionProperty: 'width', transitionDuration: '350ms' } as ViewStyle,
});

type Props = { nome: string; valor: number; maximo: number; rotulo: string; destaque?: boolean };

/** Barra horizontal que começa no zero, com o valor escrito ao lado do nome. */
export function Barra({ nome, valor, maximo, rotulo, destaque = false }: Props) {
  return (
    <View style={{ gap: 6 }}>
      <View style={estilos.legenda}>
        <Text style={[estilos.nome, { color: tema.texto }]}>{nome}</Text>
        <Text style={[estilos.valor, { color: tema.texto }]}>{rotulo}</Text>
      </View>
      <View
        style={[
          { height: 22, borderRadius: 4 },
          { width: `${(valor / maximo) * 100}%`, backgroundColor: destaque ? tema.azul : tema.neutro },
          transicao,
        ]}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  legenda: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 },
  nome: { flexShrink: 1, fontFamily: Fontes.medio, fontSize: 16, lineHeight: 22 },
  valor: { fontFamily: Fontes.titulo, fontSize: 20, lineHeight: 26, fontVariant: ['tabular-nums'] },
});
