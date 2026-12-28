import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';
import { Platform } from 'react-native';

export type Idioma = 'pt' | 'en';
/** Todo texto visível existe nas duas línguas; o TypeScript acusa se faltar uma. */
export type Bilingue = Record<Idioma, string>;

type Contexto = {
  idioma: Idioma;
  mudarIdioma: (idioma: Idioma) => void;
  t: (texto: Bilingue) => string;
  numero: (valor: number, casas?: number) => string;
};

const IdiomaContexto = createContext<Contexto | null>(null);

export function ProvedorDeIdioma({ children }: PropsWithChildren) {
  const [idioma, mudarIdioma] = useState<Idioma>('pt');

  useEffect(() => {
    if (Platform.OS === 'web') document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
  }, [idioma]);

  const valor: Contexto = {
    idioma,
    mudarIdioma,
    t: (texto) => texto[idioma],
    numero: (n, casas = 0) => {
      const fixo = n.toFixed(casas);
      return idioma === 'pt' ? fixo.replace('.', ',') : fixo;
    },
  };

  return <IdiomaContexto value={valor}>{children}</IdiomaContexto>;
}

export function useIdioma() {
  const contexto = use(IdiomaContexto);
  if (!contexto) throw new Error('useIdioma precisa estar dentro de ProvedorDeIdioma');
  return contexto;
}
