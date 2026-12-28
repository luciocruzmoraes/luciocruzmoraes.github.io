import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fontes, LarguraMaxima, tamanhoFluido, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import { links } from '@/content/perfil';

import { LinkBotao } from './link-botao';

export function Rodape() {
  const { t } = useIdioma();
  const { bottom } = useSafeAreaInsets();

  return (
    <View role="contentinfo" style={{ backgroundColor: tema.verde, paddingBottom: bottom }}>
      <View style={estilos.conteudo}>
        <Text role="heading" aria-level={2} style={estilos.titulo}>
          {t({ pt: 'Vamos conversar?', en: 'Want to talk?' })}
        </Text>
        <View style={estilos.links}>
          {links.linkedin && <LinkBotao href={links.linkedin as `https://${string}`} texto="LinkedIn" />}
          <LinkBotao
            href={links.github as `https://${string}`}
            texto="GitHub"
            tipo={links.linkedin ? 'contorno' : 'cheio'}
          />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    width: '100%',
    maxWidth: LarguraMaxima,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 56,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  titulo: { fontFamily: Fontes.titulo, fontSize: tamanhoFluido(30, 4, 44), color: tema.texto },
  links: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
