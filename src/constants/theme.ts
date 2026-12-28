import { Platform } from 'react-native';

/** Paleta única, no tom da capa do LinkedIn: preto, azul claro e verde. */
export const tema = {
  fundo: '#0e1116',
  superficie: '#161b22',
  texto: '#eef2f6',
  textoSuave: '#a6b1bf',
  linha: '#2c3541',
  neutro: '#566273',
  azul: '#78aefc',
  verde: '#17392f',
  verdePastel: '#a9d6bd',
  alerta: '#ffab91',
  /** Texto escuro, usado sobre o azul e o verde pastel. */
  tinta: '#0e1116',
};

export const Fontes = {
  titulo: 'BricolageGrotesque_700Bold',
  texto: 'InstrumentSans_400Regular',
  medio: 'InstrumentSans_500Medium',
  forte: 'InstrumentSans_600SemiBold',
};

/** Tamanho que acompanha a largura da tela no site e é fixo no aplicativo. */
export function tamanhoFluido(minimo: number, vw: number, maximo: number): number {
  return Platform.OS === 'web'
    ? (`clamp(${minimo}px, ${vw}vw, ${maximo}px)` as unknown as number)
    : minimo;
}

export const LarguraMaxima = 1120;
