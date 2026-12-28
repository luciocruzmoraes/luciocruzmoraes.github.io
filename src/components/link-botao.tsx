import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Fontes, tema } from '@/constants/theme';

type Props = { href: Href; texto: string; tipo?: 'cheio' | 'contorno' };

export function LinkBotao({ href, texto, tipo = 'cheio' }: Props) {
  const externo = typeof href === 'string' && href.startsWith('https://');
  const cores = {
    cheio: { backgroundColor: tema.azul, borderColor: tema.azul, color: tema.tinta },
    contorno: { borderColor: tema.neutro, color: tema.texto },
  }[tipo];

  return (
    <Link href={href} target={externo ? '_blank' : undefined} rel={externo ? 'noopener' : undefined} style={[estilos.botao, cores]}>
      {texto}
    </Link>
  );
}

const estilos = StyleSheet.create({
  botao: {
    fontFamily: Fontes.forte,
    fontSize: 16,
    lineHeight: 22,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderRadius: 8,
    overflow: 'hidden',
    textAlign: 'center',
  },
});
