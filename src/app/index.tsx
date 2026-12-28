import type { Metadata } from 'expo-router/server';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { Cabecalho } from '@/components/cabecalho';
import { CartaoProjeto } from '@/components/cartao-projeto';
import { LinkBotao } from '@/components/link-botao';
import { Carrossel } from '@/components/carrossel';
import { Circuito } from '@/components/circuito';
import { Faixa, Pagina } from '@/components/pagina';
import { Fontes, tamanhoFluido, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import { perfil } from '@/content/perfil';
import { projetos } from '@/content/projetos';

export function generateMetadata(): Metadata {
  return {
    title: 'Lúcio Moraes | Portfólio',
    description: 'Portfólio de Lúcio Moraes: soluções com IA, automação e dados, com resultados medidos.',
  };
}

export default function Inicio() {
  const { t } = useIdioma();
  const rolagem = useRef<ScrollViewInstance>(null);
  const [topoProjetos, setTopoProjetos] = useState(0);

  return (
    <Pagina ref={rolagem} titulo={t({ pt: 'Lúcio Moraes | Portfólio', en: 'Lúcio Moraes | Portfolio' })}>
      <View>
        <Cabecalho />
        <Faixa style={estilos.abertura}>
          <Text role="heading" aria-level={1} style={estilos.chamada}>
            {t(perfil.chamada)}
          </Text>
          <Text style={estilos.resumo}>{t(perfil.resumo)}</Text>
          <View style={estilos.acoes}>
            <Pressable
              role="button"
              onPress={() => rolagem.current?.scrollTo({ y: topoProjetos, animated: true })}
              style={[estilos.botao, { backgroundColor: tema.azul }]}>
              <Text style={estilos.botaoTexto}>{t({ pt: 'Ver projetos', en: 'View projects' })}</Text>
            </Pressable>
            <LinkBotao href="/sobre" texto={t({ pt: 'Sobre mim', en: 'About me' })} tipo="contorno" />
          </View>
        </Faixa>
        <Circuito />
      </View>

      <View
        onLayout={(evento) => setTopoProjetos(evento.nativeEvent.layout.y)}
        style={estilos.secao}>
        <Carrossel titulo={t({ pt: 'Projetos', en: 'Projects' })}>
          {projetos.map((projeto) => (
            <CartaoProjeto key={projeto.slug} projeto={projeto} />
          ))}
        </Carrossel>
        <Faixa>
          <Text style={estilos.emConstrucao}>{t(perfil.emConstrucao)}</Text>
        </Faixa>
      </View>
    </Pagina>
  );
}

const estilos = StyleSheet.create({
  abertura: { paddingTop: 72, paddingBottom: 48, gap: 28 },
  chamada: {
    fontFamily: Fontes.titulo,
    fontSize: tamanhoFluido(42, 7, 88),
    lineHeight: tamanhoFluido(46, 7.3, 92),
    letterSpacing: -1.2,
    color: tema.texto,
  },
  resumo: { fontFamily: Fontes.texto, fontSize: 19, lineHeight: 29, color: tema.textoSuave, maxWidth: 520 },
  acoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  botao: { minHeight: 48, borderRadius: 8, paddingHorizontal: 20, justifyContent: 'center' },
  botaoTexto: { fontFamily: Fontes.forte, fontSize: 16, color: tema.tinta },
  secao: { paddingVertical: 72, gap: 32 },
  emConstrucao: { color: tema.textoSuave, fontFamily: Fontes.texto, fontSize: 16, lineHeight: 25, maxWidth: 680 },
});
