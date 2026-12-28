import type { ImageSource } from 'expo-image';

import type { Bilingue } from './idioma';

export const foto: ImageSource | number | null = require('@/assets/images/foto.png');

export const links: { github: string; linkedin: string | null } = {
  github: 'https://github.com/luciocruzmoraes',
  linkedin: 'https://www.linkedin.com/in/luciomoraes',
};

type Item = { nome: Bilingue; detalhe: Bilingue };

// Origem: perfil do LinkedIn, lido em 28/12/2026.
export const perfil = {
  nome: 'Lúcio Moraes',
  chamada: {
    pt: 'Construo soluções com IA, automação e dados.',
    en: 'I build solutions with AI, automation and data.',
  },
  resumo: {
    pt: 'Parto de um problema real, construo o sistema e meço o resultado: onde ele acerta e onde erra.',
    en: 'I start from a real problem, build the system and measure the result: where it succeeds and where it fails.',
  },
  sobre: [
    {
      pt: 'Trabalho construindo soluções. Começo pelo processo: mapear, entender onde está o gargalo e decidir o que compensa automatizar.',
      en: 'I build solutions for a living. I start with the process: mapping it, finding the bottleneck and deciding what is worth automating.',
    },
    {
      pt: 'Depois escolho a ferramenta. Pode ser um robô, um modelo de machine learning ou um grupo de agentes de IA, como o que criei para transformar a transcrição de uma reunião no rascunho de um documento de requisitos.',
      en: 'Then I choose the tool. It can be a robot, a machine learning model or a group of AI agents, like the one I created to turn a meeting transcript into the draft of a requirements document.',
    },
    {
      pt: 'Por fim, testo. Comparo cada solução com uma alternativa simples e registro também o que não funcionou.',
      en: 'Finally, I test. I compare each solution with a simple alternative and also record what did not work.',
    },
  ] satisfies Bilingue[],
  trajetoria: [
    {
      titulo: { pt: 'Formação', en: 'Education' },
      itens: [
        {
          nome: { pt: 'Bacharelado em Engenharia de Software', en: "Bachelor's degree in Software Engineering" },
          detalhe: { pt: 'UTFPR, 2022 a 2025', en: 'UTFPR, 2022 to 2025' },
        },
        {
          nome: { pt: 'Aprendizado de Máquina, disciplina de mestrado', en: "Machine Learning, master's course" },
          detalhe: {
            pt: 'PPGI/UTFPR, aluno externo, 2026. Aprovado com nota 10.',
            en: 'PPGI/UTFPR, non-degree student, 2026. Passed with a grade of 10 out of 10.',
          },
        },
      ],
    },
    {
      titulo: { pt: 'Certificados', en: 'Certificates' },
      itens: [
        { nome: { pt: 'GitHub Copilot (GH-300)', en: 'GitHub Copilot (GH-300)' }, detalhe: { pt: 'Microsoft, 2026', en: 'Microsoft, 2026' } },
        {
          nome: { pt: 'Como implementar a LGPD', en: 'Implementing LGPD, the Brazilian data protection law' },
          detalhe: { pt: 'Enap, 2025', en: 'Enap, 2025' },
        },
        {
          nome: { pt: 'Análise de dados como suporte à tomada de decisão', en: 'Data analysis for decision making' },
          detalhe: { pt: 'Enap, 2025', en: 'Enap, 2025' },
        },
        { nome: { pt: 'Foundations of Cybersecurity', en: 'Foundations of Cybersecurity' }, detalhe: { pt: 'Google, 2025', en: 'Google, 2025' } },
      ],
    },
    {
      titulo: { pt: 'Idiomas', en: 'Languages' },
      itens: [
        { nome: { pt: 'Inglês', en: 'English' }, detalhe: { pt: 'Avançado. EF SET 74/100 (C2), 2026.', en: 'Advanced. EF SET 74/100 (C2), 2026.' } },
        { nome: { pt: 'Espanhol', en: 'Spanish' }, detalhe: { pt: 'Básico', en: 'Basic' } },
      ],
    },
  ] as { titulo: Bilingue; itens: Item[] }[],
  areas: [
    {
      nome: { pt: 'IA e machine learning', en: 'AI and machine learning' },
      itens: 'Python, scikit-learn, Ollama, FastAPI',
    },
    { nome: { pt: 'Automação', en: 'Automation' }, itens: 'UiPath, Power Automate' },
    { nome: { pt: 'Dados', en: 'Data' }, itens: 'SQL, Power BI, pandas, SciPy' },
    { nome: { pt: 'Aplicações', en: 'Applications' }, itens: 'Streamlit, React Native, TypeScript' },
  ] satisfies { nome: Bilingue; itens: string }[],
  emConstrucao: {
    pt: 'Em construção: um auditor de LGPD, com 4 agentes que vão ler o código de um aplicativo fictício e apontar possíveis problemas com dados pessoais.',
    en: 'In progress: a data privacy auditor, with 4 agents that will read the code of a fictional app and flag possible personal data issues under LGPD, the Brazilian data protection law.',
  },
};
