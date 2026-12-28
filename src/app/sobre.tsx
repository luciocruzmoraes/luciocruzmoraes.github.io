import type { Metadata } from 'expo-router/server';
import { StyleSheet, Text, View } from 'react-native';

import { Cabecalho } from '@/components/cabecalho';
import { Faixa, Pagina } from '@/components/pagina';
import { Retrato } from '@/components/retrato';
import { Fontes, tamanhoFluido, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import { perfil } from '@/content/perfil';

export function generateMetadata(): Metadata {
  return { title: 'Sobre mim | Lúcio Moraes', description: perfil.resumo.pt };
}

export default function Sobre() {
  const { t } = useIdioma();
  const blocos: typeof perfil.trajetoria = [
    ...perfil.trajetoria,
    {
      titulo: { pt: 'Ferramentas', en: 'Tools' },
      itens: perfil.areas.map(({ nome, itens }) => ({ nome, detalhe: { pt: itens, en: itens } })),
    },
  ];

  return (
    <Pagina titulo={t({ pt: 'Sobre mim | Lúcio Moraes', en: 'About me | Lúcio Moraes' })}>
      <View style={{ borderBottomWidth: 1, borderColor: tema.linha }}>
        <Cabecalho voltar={{ pt: 'Início', en: 'Home' }} />
        <Faixa style={estilos.abertura}>
          <View style={estilos.aberturaTexto}>
            <Text role="heading" aria-level={1} style={estilos.nome}>
              {perfil.nome}
            </Text>
            <Text style={estilos.resumo}>{t(perfil.resumo)}</Text>
          </View>
          <Retrato />
        </Faixa>
      </View>

      <Faixa style={estilos.colunas}>
        <View style={estilos.texto}>
          {perfil.sobre.map((paragrafo) => (
            <Text key={paragrafo.pt} style={[estilos.paragrafo, { color: tema.texto }]}>
              {t(paragrafo)}
            </Text>
          ))}
        </View>
        <View style={estilos.blocos}>
          {blocos.map((bloco) => (
            <View key={bloco.titulo.pt} style={{ gap: 4 }}>
              <Text role="heading" aria-level={2} style={[estilos.titulo, { color: tema.texto }]}>
                {t(bloco.titulo)}
              </Text>
              {bloco.itens.map((item) => (
                <View key={item.nome.pt} style={[estilos.item, { borderColor: tema.linha }]}>
                  <Text style={[estilos.itemNome, { color: tema.texto }]}>{t(item.nome)}</Text>
                  <Text style={[estilos.itemDetalhe, { color: tema.textoSuave }]}>{t(item.detalhe)}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </Faixa>
    </Pagina>
  );
}

const estilos = StyleSheet.create({
  abertura: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 40,
    paddingTop: 40,
    paddingBottom: 64,
  },
  aberturaTexto: { flexGrow: 1, flexShrink: 1, flexBasis: 320, gap: 16 },
  nome: {
    fontFamily: Fontes.titulo,
    fontSize: tamanhoFluido(40, 6, 72),
    lineHeight: tamanhoFluido(46, 6.5, 78),
    letterSpacing: -0.8,
    color: tema.texto,
  },
  resumo: { fontFamily: Fontes.texto, fontSize: 19, lineHeight: 29, color: tema.textoSuave, maxWidth: 520 },
  colunas: { flexDirection: 'row', flexWrap: 'wrap', gap: 56, paddingVertical: 64 },
  texto: { flexGrow: 1, flexShrink: 1, flexBasis: 320, gap: 20 },
  paragrafo: { fontFamily: Fontes.texto, fontSize: 18, lineHeight: 30, maxWidth: 600 },
  blocos: { flexGrow: 1, flexShrink: 1, flexBasis: 320, gap: 36 },
  titulo: { fontFamily: Fontes.titulo, fontSize: 24, lineHeight: 32, paddingBottom: 8 },
  item: { borderTopWidth: 1, paddingVertical: 14, gap: 2 },
  itemNome: { fontFamily: Fontes.forte, fontSize: 17, lineHeight: 25 },
  itemDetalhe: { fontFamily: Fontes.texto, fontSize: 16, lineHeight: 24 },
});
