import { Children, useRef, useState, type PropsWithChildren } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ScrollViewInstance,
  type ViewStyle,
} from 'react-native';

import { Fontes, LarguraMaxima, tamanhoFluido, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import { useArrastar } from '@/hooks/use-arrastar';

import { Faixa } from './pagina';

const ESPACO = 24;
const MARGEM = 24;

// No site, os cartões começam alinhados ao título e seguem até a borda da tela.
const margemWeb = `max(${MARGEM}px, calc(50% - ${LarguraMaxima / 2 - MARGEM}px))`;
const trilhoWeb = Platform.select({
  web: { scrollSnapType: 'x mandatory', scrollPaddingLeft: margemWeb } as unknown as ViewStyle,
});
const conteudoWeb = Platform.select({ web: { paddingHorizontal: margemWeb } as unknown as ViewStyle });
const cartaoWeb = Platform.select({
  web: { width: 'min(82vw, 440px)', scrollSnapAlign: 'start' } as unknown as ViewStyle,
});

/** Lista horizontal: desliza no celular, puxa com o mouse e tem setas. Aceita qualquer quantidade de cartões. */
export function Carrossel({ titulo, children }: PropsWithChildren<{ titulo: string }>) {
  const { t } = useIdioma();
  const trilho = useRef<ScrollViewInstance>(null);
  const [posicao, setPosicao] = useState(0);
  const [visivel, setVisivel] = useState(0);
  const [total, setTotal] = useState(0);
  const [passo, setPasso] = useState(0);

  useArrastar(trilho, passo);

  const ultimoClique = useRef<{ alvo: number; espera: ReturnType<typeof setTimeout> } | null>(null);

  const noInicio = posicao <= 2;
  const noFim = posicao + visivel >= total - 2;

  function andar(direcao: 1 | -1) {
    // Em cliques seguidos, conta a partir do destino anterior, e não do meio da animação.
    const base = ultimoClique.current?.alvo ?? posicao;
    const alvo = Math.max(0, Math.min((Math.round(base / passo) + direcao) * passo, total - visivel));
    clearTimeout(ultimoClique.current?.espera);
    const espera = setTimeout(() => {
      ultimoClique.current = null;
    }, 1000);
    ultimoClique.current = { alvo, espera };
    trilho.current?.scrollTo({ x: alvo, animated: true });
  }

  const setas = [
    { simbolo: '←', nome: t({ pt: 'Projeto anterior', en: 'Previous project' }), direcao: -1, parada: noInicio },
    { simbolo: '→', nome: t({ pt: 'Próximo projeto', en: 'Next project' }), direcao: 1, parada: noFim },
  ] as const;

  return (
    <View role="region" aria-label={titulo} style={{ gap: 28 }}>
      <Faixa style={estilos.topo}>
        <Text role="heading" aria-level={2} style={estilos.titulo}>
          {titulo}
        </Text>
        {/* Se todos os cartões cabem na tela, as setas não aparecem. */}
        <View style={[estilos.setas, noInicio && noFim && { opacity: 0 }]}>
          {setas.map((seta) => (
            <Pressable
              key={seta.simbolo}
              role="button"
              aria-label={seta.nome}
              disabled={seta.parada}
              onPress={() => andar(seta.direcao)}
              style={[estilos.seta, seta.parada && { opacity: 0.35 }]}>
              <Text style={estilos.simbolo}>{seta.simbolo}</Text>
            </Pressable>
          ))}
        </View>
      </Faixa>
      <ScrollView
        ref={trilho}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={Platform.OS === 'web' ? undefined : passo || undefined}
        scrollEventThrottle={32}
        onScroll={(evento) => setPosicao(evento.nativeEvent.contentOffset.x)}
        onLayout={(evento) => setVisivel(evento.nativeEvent.layout.width)}
        onContentSizeChange={(largura) => setTotal(largura)}
        style={trilhoWeb}
        contentContainerStyle={[estilos.conteudo, conteudoWeb]}>
        {Children.map(children, (cartao, indice) => (
          <View
            onLayout={
              indice === 0 ? (evento) => setPasso(evento.nativeEvent.layout.width + ESPACO) : undefined
            }
            style={[estilos.cartao, cartaoWeb]}>
            {cartao}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  titulo: {
    flexShrink: 1,
    fontFamily: Fontes.titulo,
    fontSize: tamanhoFluido(32, 4, 44),
    lineHeight: tamanhoFluido(38, 4.4, 50),
    color: tema.texto,
  },
  setas: { flexDirection: 'row', gap: 8 },
  seta: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: tema.neutro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simbolo: { fontFamily: Fontes.forte, fontSize: 20, lineHeight: 26, color: tema.texto },
  conteudo: { gap: ESPACO, paddingHorizontal: MARGEM, paddingVertical: 4 },
  cartao: { width: 300 },
});
