# Site do portfólio

Site e app com meus projetos, feitos com um único código em React Native (Expo). É a vitrine do portfólio e fica fora da fila de projetos.

Antes de usar uma API do Expo, seguir o [AGENTS.md](AGENTS.md): consultar a documentação da versão 58.

## Como trabalhar comigo

- Responder em português do Brasil, de forma simples e direta.
- Antes de cada etapa, apresentar o plano e esperar meu ok.
- O agente faz a configuração, a publicação automática e as partes repetitivas. As telas foram escritas pelo agente em 28/12/2026, a meu pedido; eu reviso.
- Ao fim de cada etapa: rodar as verificações, resumir, fazer 3 perguntas de entrevista e atualizar este arquivo.

## Regras

- Só fatos e números reais, conferidos nos arquivos de resultado de cada projeto. O que faltar fica entre colchetes.
- Nada da empresa onde trabalho. Sem telefone, endereço, senhas ou chaves.
- Só entram projetos com repositório público.
- Custo zero. Não publicar na Play Store.
- Commit, repositório remoto e publicação só com meu ok.

## Etapas

1. Estrutura: projeto Expo, tela inicial no navegador e no celular.
2. Conteúdo: arquivo de dados com os 3 projetos públicos, em português e inglês.
3. Telas: início, lista, detalhe e contato.
4. Visual: cores, celular e computador, acessibilidade.
5. Testes: dados completos nas duas línguas, links e telas.
6. Publicação: conferência de segurança e envio para `luciocruzmoraes.github.io`.

**Etapa atual:** 1 a 6 com primeira versão pronta em 28/12/2026. Perfil, foto e link vieram do LinkedIn. Falta: teste em um celular de verdade e os vídeos da previsão e dos horários, que dependem das interfaces (projeto 1B da fila).

## Mapa do código

- `src/content/`: todos os textos, nas duas línguas, e os números dos gráficos.
- `src/app/`: telas (`index` é a landing page, `sobre` é o perfil, `projetos/[slug]` é cada projeto).
- `src/components/`: carrossel, cartões, barras e cabeçalho.
- `assets/images/projetos/`: uma imagem por projeto, 1600x1000, feita com material real (previsões, horário gerado, tela e documento).
- `src/constants/theme.ts`: cores e fontes.

## Decisões

| Data | Decisão | Motivo | O que perdemos |
|---|---|---|---|
| 28/12/2026 | GitHub Pages | Grátis e no mesmo lugar dos projetos | Não roda código no servidor |
| 28/12/2026 | Expo, com React Native para site e app | Um código só | Página mais pesada que HTML puro |
| 28/12/2026 | Páginas estáticas (`web.output: static`) | O GitHub Pages só entrega arquivos prontos | Cada página precisa ser conhecida na hora de gerar o site |
| 28/12/2026 | Gráficos desenhados em código, no lugar das imagens dos posts | Mudam de idioma e funcionam no app | Cada projeto novo precisa do seu gráfico e da sua imagem |
| 28/12/2026 | Sem cargo, empresa e seção de experiência | O foco é nas soluções que construo | Quem quiser o histórico precisa abrir o LinkedIn |
| 28/12/2026 | Tema escuro único: preto, azul claro e verde | Mesmo tom da capa do LinkedIn | Não há tema claro |
| 28/12/2026 | Projetos em carrossel | A lista vai crescer | Só parte dos projetos aparece de uma vez |
| 28/12/2026 | Foto só na tela "Sobre mim" | A página inicial destaca as soluções | A página inicial fica menos pessoal |
| 28/12/2026 | Cada projeto aceita um vídeo (campo `video` em `projetos.ts`), que só toca no play | Mostrar o projeto funcionando | O vídeo aumenta o repositório: manter curto e leve |

## Pronto significa

Site no ar, bom no celular e no computador, nas duas línguas, com testes passando e README que permite rodar do zero.
