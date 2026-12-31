import { Image } from 'expo-image';
import { Redirect, useLocalSearchParams } from 'expo-router';
import type { Metadata } from 'expo-router/server';
import { StyleSheet, Text, View } from 'react-native';

import { Cabecalho } from '@/components/cabecalho';
import { LinkBotao } from '@/components/link-botao';
import { Faixa, Pagina } from '@/components/pagina';
import { ResultadoProjeto } from '@/components/resultado-projeto';
import { Video } from '@/components/video';
import { Fontes, tamanhoFluido, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import { projetos } from '@/content/projetos';

export function generateStaticParams() {
  return projetos.map(({ slug }) => ({ slug }));
}

export function generateMetadata(_: unknown, params: Record<string, string | string[]>): Metadata {
  const projeto = projetos.find(({ slug }) => slug === params.slug);
  if (!projeto) return { title: 'Lúcio Moraes | Portfólio' };
  return { title: `${projeto.titulo.pt} | Lúcio Moraes`, description: projeto.resumo.pt };
}

export default function TelaDoProjeto() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { t, idioma } = useIdioma();
  const projeto = projetos.find((p) => p.slug === slug);

  if (!projeto) return <Redirect href="/" />;

  const secoes = [
    { titulo: { pt: 'O problema', en: 'The problem' }, texto: projeto.problema },
    { titulo: { pt: 'O que fiz', en: 'What I did' }, texto: projeto.solucao },
    { titulo: { pt: 'O que aprendi', en: 'What I learned' }, texto: projeto.aprendizado },
    { titulo: { pt: 'Onde ele perde', en: 'Where it falls short' }, texto: projeto.limites },
  ];

  return (
    <Pagina titulo={`${t(projeto.titulo)} | Lúcio Moraes`}>
      <View style={{ borderBottomWidth: 1, borderColor: tema.linha }}>
        <Cabecalho voltar={{ pt: 'Todos os projetos', en: 'All projects' }} />
        <Faixa style={estilos.abertura}>
          <Text role="heading" aria-level={1} style={estilos.nome}>
            {t(projeto.titulo)}
          </Text>
          <Text style={estilos.resumo}>{t(projeto.resumo)}</Text>
        </Faixa>
      </View>

      {projeto.video && (
        <Faixa style={estilos.figura}>
          <Video
            key={idioma}
            arquivo={projeto.video.arquivo[idioma]}
            descricao={t(projeto.video.descricao)}
            style={estilos.imagem}
          />
          <Text style={estilos.legenda}>{t(projeto.video.legenda)}</Text>
        </Faixa>
      )}

      <Faixa style={estilos.figura}>
        <Image
          source={projeto.imagem.arquivo}
          alt={t(projeto.imagem.descricao)}
          contentFit="cover"
          style={estilos.imagem}
        />
        <Text style={estilos.legenda}>{t(projeto.imagem.legenda)}</Text>
      </Faixa>

      <Faixa style={estilos.colunas}>
        <View style={estilos.texto}>
          {secoes.map((secao) => (
            <View key={secao.titulo.pt} style={{ gap: 8 }}>
              <Text role="heading" aria-level={2} style={[estilos.titulo, { color: tema.texto }]}>
                {t(secao.titulo)}
              </Text>
              <Text style={[estilos.paragrafo, { color: tema.texto }]}>{t(secao.texto)}</Text>
            </View>
          ))}
        </View>
        <View style={estilos.lateral}>
          <ResultadoProjeto slug={projeto.slug} />
          <Text style={[estilos.tecnologias, { color: tema.textoSuave }]}>
            {`${t({ pt: 'Feito com', en: 'Built with' })} ${projeto.tecnologias.join(', ')}.`}
          </Text>
          {projeto.tela && (
            <LinkBotao
              href={projeto.tela as `https://${string}`}
              texto={t({ pt: 'Abrir a tela do projeto', en: 'Open the app (in Portuguese)' })}
            />
          )}
          <LinkBotao
            href={projeto.repositorio as `https://${string}`}
            texto={t({ pt: 'Ver código no GitHub', en: 'View code on GitHub' })}
            tipo={projeto.tela ? 'contorno' : 'cheio'}
          />
        </View>
      </Faixa>
    </Pagina>
  );
}

const estilos = StyleSheet.create({
  abertura: { paddingTop: 40, paddingBottom: 56, gap: 16 },
  nome: {
    fontFamily: Fontes.titulo,
    fontSize: tamanhoFluido(36, 5, 58),
    lineHeight: tamanhoFluido(41, 5.5, 63),
    letterSpacing: -0.6,
    color: tema.texto,
  },
  resumo: { fontFamily: Fontes.texto, fontSize: 19, lineHeight: 29, color: tema.textoSuave, maxWidth: 620 },
  figura: { paddingTop: 40, gap: 12 },
  imagem: { width: '100%', aspectRatio: 1.6, borderRadius: 12, borderWidth: 1, borderColor: tema.linha },
  legenda: { fontFamily: Fontes.texto, fontSize: 15, lineHeight: 23, color: tema.textoSuave, maxWidth: 760 },
  colunas: { flexDirection: 'row', flexWrap: 'wrap', gap: 48, paddingVertical: 56 },
  texto: { flexGrow: 1, flexShrink: 1, flexBasis: 320, gap: 32 },
  lateral: { flexGrow: 1, flexShrink: 1, flexBasis: 320, gap: 20 },
  titulo: { fontFamily: Fontes.titulo, fontSize: 24, lineHeight: 30 },
  paragrafo: { fontFamily: Fontes.texto, fontSize: 17, lineHeight: 28, maxWidth: 600 },
  tecnologias: { fontFamily: Fontes.texto, fontSize: 16, lineHeight: 25 },
});
