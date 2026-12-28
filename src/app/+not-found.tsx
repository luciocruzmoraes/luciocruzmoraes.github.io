import { StyleSheet, Text } from 'react-native';

import { Cabecalho } from '@/components/cabecalho';
import { LinkBotao } from '@/components/link-botao';
import { Faixa, Pagina } from '@/components/pagina';
import { Fontes, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';

export default function NaoEncontrada() {
  const { t } = useIdioma();
  const titulo = t({ pt: 'Esta página não existe', en: 'This page does not exist' });

  return (
    <Pagina titulo={`${titulo} | Lúcio Moraes`}>
      <Cabecalho />
      <Faixa style={estilos.conteudo}>
        <Text role="heading" aria-level={1} style={estilos.titulo}>
          {titulo}
        </Text>
        <LinkBotao href="/" texto={t({ pt: 'Ir para o início', en: 'Go to the home page' })} />
      </Faixa>
    </Pagina>
  );
}

const estilos = StyleSheet.create({
  conteudo: { paddingVertical: 96, gap: 28, alignItems: 'flex-start' },
  titulo: { fontFamily: Fontes.titulo, fontSize: 40, lineHeight: 46, color: tema.texto },
});
