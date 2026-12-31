import type { ImageSource } from 'expo-image';

import type { Bilingue, Idioma } from './idioma';

export type Slug = 'previsao-de-demanda' | 'horarios-de-turmas' | 'kt-para-drp';

export type Projeto = {
  slug: Slug;
  titulo: Bilingue;
  resumo: Bilingue;
  /** Resultado principal, mostrado na miniatura e no topo da tela. */
  resultado: Bilingue;
  imagem: { arquivo: ImageSource | number; descricao: Bilingue; legenda: Bilingue };
  /** Gravação do projeto funcionando, uma por idioma (a legenda muda com o site). Sem ela, a tela mostra a imagem. */
  video?: { arquivo: Record<Idioma, number>; descricao: Bilingue; legenda: Bilingue };
  problema: Bilingue;
  solucao: Bilingue;
  aprendizado: Bilingue;
  limites: Bilingue;
  tecnologias: string[];
  repositorio: string;
  /** Endereço da tela do projeto, quando ela abre no navegador. */
  tela?: string;
};

// A origem de cada número está em ../posts/*.md, na tabela "Conferência dos números".
export const projetos: Projeto[] = [
  {
    slug: 'previsao-de-demanda',
    titulo: { pt: 'Previsão de demanda de turmas', en: 'Course demand forecasting' },
    resumo: {
      pt: 'Quantos alunos vão se matricular em cada disciplina no próximo semestre?',
      en: 'How many students will enroll in each course next semester?',
    },
    resultado: {
      pt: 'Erro 8% menor no Random Forest ao usar os pré-requisitos',
      en: '8% lower Random Forest error when using prerequisites',
    },
    imagem: {
      arquivo: require('@/assets/images/projetos/previsao.jpg'),
      descricao: {
        pt: 'Gráfico de pontos com a previsão e o valor real de matrículas. A maior parte acompanha a linha diagonal, que marca o acerto exato.',
        en: 'Scatter plot of forecast and actual enrollments. Most points follow the diagonal line, which marks an exact match.',
      },
      legenda: {
        pt: 'As 21.815 previsões do Random Forest com pré-requisitos. Na horizontal, as matrículas reais; na vertical, as previstas. Em azul, erro abaixo de 20%. A linha marca o acerto exato, e a escala é logarítmica: valores menores que 1 aparecem no 1.',
        en: 'All 21,815 forecasts from the Random Forest with prerequisites. Horizontal: actual enrollments; vertical: forecast. Blue means an error below 20%. The line marks an exact match, and the scale is logarithmic: values under 1 are shown at 1.',
      },
    },
    video: {
      arquivo: {
        pt: require('@/assets/videos/previsao-pt.mp4'),
        en: require('@/assets/videos/previsao-en.mp4'),
      },
      descricao: {
        pt: 'Gravação da tela do projeto, passando pelas seções Visão geral, Por disciplina, Efeito do pré-requisito e Vagas, com os números em destaque e legendas. Sem som.',
        en: 'Recording of the project screen, going through the Overview, By course, Prerequisite effect and Seats sections, with the key numbers highlighted and captions. No sound.',
      },
      legenda: {
        pt: 'Um passeio pela tela da previsão, com legendas e sem narração. Os números são os mesmos do estudo: 21.815 previsões, erro médio de 9,20 matrículas e 10,7% menos vagas faltando.',
        en: 'A walkthrough of the forecast screen, with captions and no narration. The numbers match the study: 21,815 forecasts, an average error of 9.20 enrollments and 10.7% fewer missing seats.',
      },
    },
    problema: {
      pt: 'A universidade planeja as turmas antes de saber quantos alunos vão se matricular. Testei se a procura pelos pré-requisitos ajuda a prever a procura pela disciplina seguinte.',
      en: 'Universities plan classes before they know how many students will enroll. I tested whether demand for the prerequisites helps predict demand for the next course.',
    },
    solucao: {
      pt: 'Com dados abertos da UFRN, comparei métodos simples com modelos de machine learning, sem e com os pré-requisitos. Foram 21.815 previsões de 3.308 disciplinas, sempre para semestres posteriores aos do treino.',
      en: 'Using open data from UFRN, a Brazilian university, I compared simple methods with machine learning models, with and without prerequisites. That made 21,815 predictions for 3,308 courses, always for semesters later than the training ones.',
    },
    aprendizado: {
      pt: 'A informação dos pré-requisitos ajudou os modelos baseados em árvores e quase não mudou a regressão linear.',
      en: 'Prerequisite data helped the tree-based models and barely changed the linear regression.',
    },
    limites: {
      pt: 'Na simulação de vagas, o plano do modelo deixou 10,7% menos vagas faltantes, mas mais disciplinas passaram da capacidade: 18,8%, contra 14,0% no plano real. O estudo usa dados históricos e nada foi aplicado na universidade.',
      en: "In the seat simulation, the model's plan left 10.7% fewer missing seats, but more courses went over capacity: 18.8%, versus 14.0% in the actual plan. The study uses historical data and nothing was applied at the university.",
    },
    tecnologias: ['Python', 'scikit-learn', 'pandas', 'SciPy', 'Matplotlib'],
    repositorio: 'https://github.com/luciocruzmoraes/previsao-demanda-prerequisitos',
    tela: 'https://luciocruzmoraes.github.io/previsao-demanda-prerequisitos/',
  },
  {
    slug: 'horarios-de-turmas',
    titulo: { pt: 'PG-PSSR: horários de turmas', en: 'PG-PSSR: class scheduling' },
    resumo: {
      pt: 'Prever matrículas ajuda um algoritmo a montar horários com menos conflitos?',
      en: 'Does forecasting enrollments help an algorithm build schedules with fewer conflicts?',
    },
    resultado: {
      pt: 'De 206 para 77 conflitos, sem ajuda da previsão',
      en: 'From 206 to 77 conflicts, with no help from the forecast',
    },
    imagem: {
      arquivo: require('@/assets/images/projetos/horarios.jpg'),
      descricao: {
        pt: 'Grade semanal de segunda a sexta, com manhã, tarde e noite. Cada bloco é uma aula, identificada pelo código da disciplina.',
        en: 'Weekly timetable from Monday to Friday, with morning, afternoon and evening. Each block is a class, labeled with its course code.',
      },
      legenda: {
        pt: 'Horário das 40 turmas gerado pelo algoritmo, em uma das 30 execuções da versão com peso extra. M, T e N são manhã, tarde e noite.',
        en: 'Timetable for the 40 classes generated by the algorithm, in one of the 30 runs of the version with extra weight. M, T and N stand for morning, afternoon and evening.',
      },
    },
    video: {
      arquivo: {
        pt: require('@/assets/videos/horarios-pt.mp4'),
        en: require('@/assets/videos/horarios-en.mp4'),
      },
      descricao: {
        pt: 'Gravação da tela do projeto, passando pelas seções Resultado, Horário, Previsão e Métodos, com os números em destaque e legendas. Sem som.',
        en: 'Recording of the project screen, going through the Result, Timetable, Forecast and Methods sections, with the key numbers highlighted and captions. No sound.',
      },
      legenda: {
        pt: 'Um passeio pela tela do PG-PSSR, com legendas e sem narração. O peso extra reduziu os alunos em choque de 206 para 77, e somar a previsão não fez diferença.',
        en: 'A walkthrough of the PG-PSSR screen, with captions and no narration. The extra weight cut students in clashing classes from 206 to 77, and adding the forecast made no difference.',
      },
    },
    problema: {
      pt: 'Se já sei quais turmas vão encher, o algoritmo poderia dar prioridade a elas na hora de resolver conflitos de horário. Eu quis testar se isso funciona.',
      en: 'If I know which classes will fill up, the algorithm could prioritize them when resolving schedule conflicts. I wanted to test whether that works.',
    },
    solucao: {
      pt: 'Fiz um piloto com 40 turmas reais da UFRN e 4 versões de um algoritmo de otimização, 30 execuções cada. Uma versão tinha só um peso extra para turmas com alunos em comum; outra tinha o peso e a previsão.',
      en: 'I ran a pilot with 40 real classes from UFRN and 4 versions of an optimization algorithm, 30 runs each. One version had only an extra weight for classes that share students; another had the weight and the forecast.',
    },
    aprendizado: {
      pt: 'Quem ajudou foi o peso, não a previsão. Sem a versão que tinha só o peso, eu teria dado o crédito à previsão.',
      en: 'The weight helped, not the forecast. Without the version that had only the weight, I would have credited the forecast.',
    },
    limites: {
      pt: 'A melhora teve um preço: o custo dos conflitos na grade curricular subiu de 98 para 120. É um piloto pequeno, de uma única universidade, e nenhum horário foi aplicado de verdade.',
      en: 'The improvement had a cost: the curriculum conflict cost rose from 98 to 120. This is a small pilot from a single university, and no schedule was actually applied.',
    },
    tecnologias: ['Python', 'DEAP', 'scikit-learn', 'statsmodels', 'pandas'],
    repositorio: 'https://github.com/luciocruzmoraes/pg-pssr',
    tela: 'https://luciocruzmoraes.github.io/pg-pssr/',
  },
  {
    slug: 'kt-para-drp',
    titulo: { pt: 'Da reunião ao documento', en: 'From meeting to document' },
    resumo: {
      pt: 'A transcrição de uma reunião vira o rascunho de um documento de requisitos para RPA.',
      en: 'A meeting transcript becomes the draft of a requirements document for RPA.',
    },
    resultado: {
      pt: 'Rascunho em Word com fluxograma, feito com modelos locais',
      en: 'A Word draft with a flowchart, made with local models',
    },
    imagem: {
      arquivo: require('@/assets/images/projetos/reuniao.jpg'),
      descricao: {
        pt: 'Tela do sistema, onde se envia a transcrição, ao lado de uma página do documento gerado e do fluxograma.',
        en: 'The system screen, where the transcript is submitted, next to a page of the generated document and the flowchart.',
      },
      legenda: {
        pt: 'A tela do sistema, uma página do documento e o fluxograma gerados a partir de uma reunião fictícia.',
        en: 'The system screen, one page of the document and the flowchart generated from a fictional meeting.',
      },
    },
    video: {
      // A tela e as legendas deste são em português; o mesmo arquivo serve aos dois idiomas.
      arquivo: {
        pt: require('@/assets/videos/reuniao.mp4'),
        en: require('@/assets/videos/reuniao.mp4'),
      },
      descricao: {
        pt: 'Gravação do sistema: a transcrição é enviada, os agentes trabalham e o documento gerado aparece no final. Sem som.',
        en: 'Recording of the system: the transcript is submitted, the agents work and the generated document appears at the end. No sound.',
      },
      legenda: {
        pt: 'O sistema transforma uma reunião fictícia em documento, em um notebook com o Qwen 2.5 de 7B. O processamento levou cerca de 10 minutos e aparece acelerado. O resultado é um rascunho: nesta execução, por exemplo, o fluxograma não ligou a aprovação do gestor ao lançamento no ERP.',
        en: 'The system turns a fictional meeting into a document, on a laptop with the 7B Qwen 2.5 model. Processing took about 10 minutes and is sped up here. The result is a draft: in this run, for example, the flowchart did not connect the manager approval to the ERP entry. The screen and the document are in Portuguese.',
      },
    },
    problema: {
      pt: 'Antes de automatizar um processo, alguém o explica em uma reunião. Depois, um analista revê a gravação e escreve etapas, regras, exceções e riscos. É um trabalho demorado, e detalhes se perdem.',
      en: 'Before a process is automated, someone explains it in a meeting. Then an analyst goes over the recording and writes down steps, rules, exceptions and risks. It takes time, and details get lost.',
    },
    solucao: {
      pt: 'Três agentes dividem o trabalho: um extrai os dados da conversa, um desenha o fluxograma por regras fixas e um monta o documento em Word. Os modelos rodam no próprio computador, com Ollama, e a transcrição não sai dele.',
      en: 'Three agents split the work: one extracts data from the conversation, one draws the flowchart with fixed rules, and one builds the Word document. The models run on your own computer, with Ollama, and the transcript never leaves it.',
    },
    aprendizado: {
      pt: 'O que o modelo não encontra vira "A validar", em vez de um texto inventado. Assim, o analista sabe o que ainda precisa perguntar.',
      en: 'What the model cannot find becomes "To be validated" instead of made-up text. That way, the analyst knows what still needs to be asked.',
    },
    limites: {
      pt: 'Na reunião fictícia de teste, o rascunho acertou volume, horário, exceções e riscos. Mas perdeu o objetivo, um pré-requisito de acesso e dois caminhos do fluxograma. É um rascunho para revisão, não um documento final.',
      en: 'In the fictional test meeting, the draft got volume, schedule, exceptions and risks right. But it missed the goal, an access prerequisite and two flowchart paths. It is a draft for review, not a final document.',
    },
    tecnologias: ['Python', 'Ollama', 'Qwen 2.5', 'Streamlit', 'python-docx', 'draw.io'],
    repositorio: 'https://github.com/luciocruzmoraes/kt-to-drp',
  },
];

// Erro médio (MAE), em matrículas. Origem: resultados/tabela_metodos.csv.
export const erroMediaMovel = 10.996;
export const errosPorModelo: { id: string; nome: Bilingue; sem: number; com: number }[] = [
  { id: 'rf', nome: { pt: 'Random Forest', en: 'Random Forest' }, sem: 10.001, com: 9.197 },
  { id: 'gb', nome: { pt: 'Gradient boosting', en: 'Gradient boosting' }, sem: 9.87, com: 9.251 },
  { id: 'rl', nome: { pt: 'Regressão linear', en: 'Linear regression' }, sem: 10.915, com: 10.913 },
];

// Medianas de 30 execuções. Origem: logs/4_piloto.txt.
export const versoesDoPiloto: { nome: Bilingue; conflitos: number; custo: number; destaque: boolean }[] = [
  { nome: { pt: 'Sem peso extra', en: 'No extra weight' }, conflitos: 206, custo: 98, destaque: false },
  { nome: { pt: 'Com peso extra', en: 'Extra weight' }, conflitos: 77, custo: 120, destaque: true },
  { nome: { pt: 'Peso e previsão', en: 'Weight and forecast' }, conflitos: 77, custo: 120, destaque: true },
];

// Trechos de exemplos/transcricao.txt e DRP_exemplo.docx (reunião fictícia).
export const extracoes: { fala: Bilingue; saida: Bilingue; acertou: boolean }[] = [
  {
    fala: { pt: 'Em média 6.000 pedidos por ano.', en: 'On average, 6,000 requests a year.' },
    saida: { pt: 'Nº médio de itens por ano: 6.000 pedidos', en: 'Average items per year: 6,000 requests' },
    acertou: true,
  },
  {
    fala: {
      pt: 'Quando o ERP está fora do ar, esperamos 15 minutos e tentamos o lançamento de novo.',
      en: 'When the ERP is down, we wait 15 minutes and try the entry again.',
    },
    saida: {
      pt: 'Exceção: esperar 15 minutos e tentar o lançamento de novo',
      en: 'Exception: wait 15 minutes and try the entry again',
    },
    acertou: true,
  },
  {
    fala: {
      pt: 'O objetivo é conferir os pedidos de reembolso enviados pelos colaboradores e liberar o pagamento dentro do prazo.',
      en: 'The goal is to check the reimbursement requests sent by employees and release payment on time.',
    },
    saida: { pt: 'Objetivo: A validar', en: 'Goal: To be validated' },
    acertou: false,
  },
];
