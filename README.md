# Portfólio

Site e aplicativo do meu portfólio, feitos com um único código em React Native (Expo).

**Site no ar:** https://luciocruzmoraes.github.io

Tem uma página inicial com os projetos em carrossel, uma tela por projeto com o resultado medido e uma tela de perfil, em português e inglês. O site é estático e a hospedagem é gratuita.

![Página inicial do site, com a frase "Construo soluções com IA, automação e dados" e os projetos](docs/tela.jpg)

## Como rodar

Requisito: Node.js 22.13 ou mais recente da linha 22, ou 24.3 em diante.

```bash
npm ci
npm run web
```

O site abre em http://localhost:8081. Para ver no celular, rode `npm start` e leia o QR code com o aplicativo Expo Go, na mesma rede Wi-Fi.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run web` | Abre o site em modo de desenvolvimento |
| `npm run typecheck` | Confere os tipos do TypeScript |
| `npm run lint` | Procura problemas no código |
| `npm run build` | Gera o site estático na pasta `dist/` |
| `npm test` | Confere textos, números, imagens e links do site gerado (rodar depois do `build`) |

## Publicação

Cada envio para a branch `main` roda as verificações e, se todas passarem, publica o site pelo GitHub Actions ([publicar.yml](.github/workflows/publicar.yml)).

## Limitações

- O aplicativo Android é gerado, mas ainda não foi testado em um aparelho de verdade.
- O texto dentro das imagens e do vídeo está só em português. Só o projeto "Da reunião ao documento" tem vídeo por enquanto.
- Os números vêm dos repositórios de cada projeto e são copiados à mão. Os testes conferem se os textos batem com os gráficos, não com os repositórios.
