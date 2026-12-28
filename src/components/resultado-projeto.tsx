import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fontes, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import {
  erroMediaMovel,
  errosPorModelo,
  extracoes,
  versoesDoPiloto,
  type Slug,
} from '@/content/projetos';

import { Barra } from './barra';

export function ResultadoProjeto({ slug }: { slug: Slug }) {
  const Resultado = { 'previsao-de-demanda': Previsao, 'horarios-de-turmas': Horarios, 'kt-para-drp': Extracao }[slug];
  return (
    <View style={[estilos.quadro, { backgroundColor: tema.superficie, borderColor: tema.linha }]}>
      <Resultado />
    </View>
  );
}

function Titulo({ children }: { children: string }) {
  return (
    <Text role="heading" aria-level={2} style={[estilos.titulo, { color: tema.texto }]}>
      {children}
    </Text>
  );
}

function Nota({ children }: { children: string }) {
  return <Text style={[estilos.nota, { color: tema.textoSuave }]}>{children}</Text>;
}

function Previsao() {
  const { t, numero } = useIdioma();
  const [id, setId] = useState(errosPorModelo[0].id);
  const modelo = errosPorModelo.find((m) => m.id === id) ?? errosPorModelo[0];
  const reducao = (1 - modelo.com / modelo.sem) * 100;

  return (
    <>
      <Titulo>{t({ pt: 'Quanto cada modelo erra', en: 'How far off each model is' })}</Titulo>
      <View role="radiogroup" aria-label={t({ pt: 'Modelo', en: 'Model' })} style={estilos.opcoes}>
        {errosPorModelo.map((m) => (
          <Pressable
            key={m.id}
            role="radio"
            aria-checked={m.id === id}
            onPress={() => setId(m.id)}
            style={[
              estilos.opcao,
              { borderColor: m.id === id ? tema.azul : tema.neutro },
              m.id === id && { backgroundColor: tema.azul },
            ]}>
            <Text style={[estilos.opcaoTexto, { color: m.id === id ? tema.tinta : tema.texto }]}>
              {t(m.nome)}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={{ gap: 18 }}>
        <Barra
          nome={t({ pt: 'Média móvel (referência)', en: 'Moving average (baseline)' })}
          valor={erroMediaMovel}
          maximo={erroMediaMovel}
          rotulo={numero(erroMediaMovel, 1)}
        />
        <Barra
          nome={t({ pt: 'Só com o histórico', en: 'History only' })}
          valor={modelo.sem}
          maximo={erroMediaMovel}
          rotulo={numero(modelo.sem, 1)}
        />
        <Barra
          nome={t({ pt: 'Com os pré-requisitos', en: 'With prerequisites' })}
          valor={modelo.com}
          maximo={erroMediaMovel}
          rotulo={numero(modelo.com, 1)}
          destaque
        />
      </View>
      <Text aria-live="polite" style={[estilos.conclusao, { color: tema.texto }]}>
        {reducao < 1
          ? t({ pt: 'Os pré-requisitos quase não fizeram diferença.', en: 'Prerequisites made almost no difference.' })
          : t({
              pt: `Os pré-requisitos reduziram o erro em ${numero(reducao, 1)}%.`,
              en: `Prerequisites cut the error by ${numero(reducao, 1)}%.`,
            })}
      </Text>
      <Nota>
        {t({
          pt: 'Erro médio, em matrículas por disciplina. Menor é melhor.',
          en: 'Mean error, in enrollments per course. Lower is better.',
        })}
      </Nota>
    </>
  );
}

function Horarios() {
  const { t, numero } = useIdioma();
  const medidas = [
    { id: 'conflitos', nome: { pt: 'Conflitos entre turmas com alunos em comum', en: 'Conflicts between classes that share students' } },
    { id: 'custo', nome: { pt: 'Custo dos conflitos na grade curricular', en: 'Curriculum conflict cost' } },
  ] as const;

  return (
    <>
      <Titulo>{t({ pt: 'O peso extra ajudou. A previsão, não.', en: 'The extra weight helped. The forecast did not.' })}</Titulo>
      {medidas.map((medida) => (
        <View key={medida.id} style={{ gap: 16 }}>
          <Text style={[estilos.conclusao, { color: tema.texto }]}>{t(medida.nome)}</Text>
          {versoesDoPiloto.map((versao) => (
            <Barra
              key={versao.nome.pt}
              nome={t(versao.nome)}
              valor={versao[medida.id]}
              maximo={206}
              rotulo={numero(versao[medida.id])}
              destaque={versao.destaque}
            />
          ))}
        </View>
      ))}
      <Nota>
        {t({
          pt: 'Mediana de 30 execuções com 40 turmas. Menor é melhor nos dois. Mostra 3 das 4 versões testadas.',
          en: 'Median of 30 runs with 40 classes. Lower is better in both. Shows 3 of the 4 versions tested.',
        })}
      </Nota>
    </>
  );
}

function Extracao() {
  const { t } = useIdioma();
  return (
    <>
      <Titulo>{t({ pt: 'O que foi dito e o que saiu no rascunho', en: 'What was said and what the draft shows' })}</Titulo>
      {extracoes.map((item) => (
        <View key={item.fala.pt} style={[estilos.extracao, { borderColor: tema.linha }]}>
          <Text style={[estilos.fala, { color: tema.textoSuave }]}>{`“${t(item.fala)}”`}</Text>
          <View style={{ gap: 2 }}>
            <Text style={[estilos.situacao, { color: item.acertou ? tema.verdePastel : tema.alerta }]}>
              {item.acertou ? t({ pt: 'Acertou', en: 'Correct' }) : t({ pt: 'Errou', en: 'Missed' })}
            </Text>
            <Text style={[estilos.saida, { color: tema.texto }]}>{t(item.saida)}</Text>
          </View>
        </View>
      ))}
      <Nota>
        {t({
          pt: 'Trechos do exemplo do repositório, com uma reunião fictícia sobre reembolso de despesas.',
          en: 'Excerpts from the repository example, translated from Portuguese: a fictional meeting about expense reimbursement.',
        })}
      </Nota>
    </>
  );
}

const estilos = StyleSheet.create({
  quadro: { borderWidth: 1.5, borderRadius: 12, padding: 24, gap: 24 },
  titulo: { fontFamily: Fontes.titulo, fontSize: 26, lineHeight: 31 },
  nota: { fontFamily: Fontes.texto, fontSize: 14, lineHeight: 21 },
  conclusao: { fontFamily: Fontes.forte, fontSize: 17, lineHeight: 24 },
  opcoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcao: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderWidth: 1.5, borderRadius: 8 },
  opcaoTexto: { fontFamily: Fontes.medio, fontSize: 15 },
  extracao: { borderTopWidth: 1, paddingTop: 20, gap: 10 },
  fala: { fontFamily: Fontes.texto, fontSize: 16, lineHeight: 24 },
  situacao: { fontFamily: Fontes.forte, fontSize: 14, lineHeight: 20 },
  saida: { fontFamily: Fontes.forte, fontSize: 17, lineHeight: 24 },
});
