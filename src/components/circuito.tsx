import { StyleSheet, View, type DimensionValue } from 'react-native';

import { tema } from '@/constants/theme';

// Posição de cada ponto na linha e para que lado sai a ramificação.
const pontos: { left: DimensionValue; ramo?: 'cima' | 'baixo'; fim?: boolean }[] = [
  { left: '12%', ramo: 'baixo' },
  { left: '38%', ramo: 'cima' },
  { left: '61%', ramo: 'baixo' },
  { left: '84%', fim: true },
];

/** Linha com pontos, a mesma ideia da capa do LinkedIn. É decorativa. */
export function Circuito() {
  return (
    <View aria-hidden style={estilos.area}>
      <View style={estilos.linha} />
      {pontos.map(({ left, ramo, fim }) => (
        <View key={String(left)} style={[estilos.eixo, { left }]}>
          {ramo && <View style={[estilos.ramo, ramo === 'cima' ? { top: 6 } : { bottom: 6 }]} />}
          {ramo && <View style={[estilos.ponta, ramo === 'cima' ? { top: 0 } : { bottom: 0 }]} />}
          <View style={fim ? estilos.fim : estilos.ponto} />
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  area: { height: 88, width: '100%', overflow: 'hidden' },
  linha: { position: 'absolute', top: 43, left: 0, width: '84%', height: 2, backgroundColor: tema.linha },
  eixo: { position: 'absolute', top: 0, bottom: 0, width: 0, alignItems: 'center', justifyContent: 'center' },
  ramo: { position: 'absolute', width: 2, height: 38, backgroundColor: tema.linha },
  ponta: { position: 'absolute', width: 8, height: 8, borderRadius: 4, backgroundColor: tema.verdePastel },
  ponto: { width: 12, height: 12, borderRadius: 6, backgroundColor: tema.neutro },
  fim: { width: 22, height: 22, borderRadius: 11, backgroundColor: tema.azul },
});
