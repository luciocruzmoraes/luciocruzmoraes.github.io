// Confere o conteúdo e o site já gerado. Rodar depois de `npm run build`.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';

const raiz = new URL('../', import.meta.url);
const ler = (caminho) => readFileSync(new URL(caminho, raiz), 'utf8');

/** Lê um arquivo de conteúdo. Cada imagem ou vídeo vira o próprio caminho. */
function carregar(caminho) {
  const { outputText } = ts.transpileModule(ler(caminho), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const modulo = { exports: {} };
  new Function('module', 'exports', 'require', outputText)(modulo, modulo.exports, (id) =>
    id.replace('@/assets/', 'assets/'),
  );
  return modulo.exports;
}

const conteudo = carregar('src/content/projetos.ts');
const { perfil, foto, links } = carregar('src/content/perfil.ts');
const { projetos, errosPorModelo, versoesDoPiloto, extracoes } = conteudo;

function textosBilingues(valor, caminho = '') {
  if (!valor || typeof valor !== 'object') return [];
  if ('pt' in valor || 'en' in valor) return [[caminho, valor]];
  return Object.entries(valor).flatMap(([chave, v]) => textosBilingues(v, `${caminho}.${chave}`));
}

test('todo texto existe em português e em inglês', () => {
  const textos = textosBilingues({ perfil, projetos, errosPorModelo, versoesDoPiloto, extracoes });
  assert.ok(textos.length > 50);
  for (const [caminho, { pt, en }] of textos) {
    assert.ok(pt?.trim(), `falta o português em ${caminho}`);
    assert.ok(en?.trim(), `falta o inglês em ${caminho}`);
  }
});

test('imagens e vídeos existem', () => {
  const arquivos = [
    foto,
    ...projetos.flatMap((p) => [p.imagem.arquivo, ...(p.video ? Object.values(p.video.arquivo) : [])]),
  ];
  for (const arquivo of arquivos.filter(Boolean)) {
    assert.ok(existsSync(new URL(arquivo, raiz)), `falta ${arquivo}`);
  }
});

test('os números dos textos batem com os dos gráficos', () => {
  const rf = errosPorModelo.find((m) => m.id === 'rf');
  const reducao = Math.round((1 - rf.com / rf.sem) * 100);
  assert.match(projetos[0].resultado.pt, new RegExp(`${reducao}%`));

  const [sem, com] = versoesDoPiloto;
  assert.match(projetos[1].resultado.pt, new RegExp(`${sem.conflitos} para ${com.conflitos}`));
  assert.match(projetos[1].limites.pt, new RegExp(`${sem.custo} para ${com.custo}`));
});

test('cada tela foi gerada com título e texto', () => {
  const telas = [
    ['index', perfil.chamada.pt],
    ['sobre', perfil.sobre[0].pt],
    ...projetos.map((p) => [`projetos/${p.slug}`, p.problema.pt]),
  ];
  for (const [tela, texto] of telas) {
    const html = ler(`dist/${tela}.html`);
    assert.match(html, /<html[^>]*lang="pt-BR"/, tela);
    assert.match(html, /<title>[^<]*Lúcio Moraes/, tela);
    assert.ok(html.includes(texto), `${tela} está sem o texto principal`);
  }
});

test('a página inicial leva a todas as telas e aos perfis', () => {
  const html = ler('dist/index.html');
  const destinos = ['/sobre', ...projetos.map((p) => `/projetos/${p.slug}`), links.github, links.linkedin];
  for (const destino of destinos) assert.ok(html.includes(`href="${destino}"`), `falta o link ${destino}`);
});

test('projeto com tela tem o botão para abrir', () => {
  const comTela = projetos.filter((p) => p.tela);
  assert.equal(comTela.length, 2);
  for (const { slug, tela } of comTela) {
    assert.ok(ler(`dist/projetos/${slug}.html`).includes(`href="${tela}"`), slug);
  }
});

test('cada projeto leva ao seu repositório', () => {
  for (const { slug, repositorio } of projetos) {
    assert.ok(ler(`dist/projetos/${slug}.html`).includes(`href="${repositorio}"`), slug);
  }
});

test('não há e-mail nem telefone nas páginas', () => {
  for (const tela of ['index', 'sobre', ...projetos.map((p) => `projetos/${p.slug}`)]) {
    const texto = ler(`dist/${tela}.html`).replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(texto, /[\w.+-]+@[\w-]+\.\w+/, tela);
    assert.doesNotMatch(texto, /\(?\d{2}\)?\s?9\d{4}[-\s]?\d{4}/, tela);
  }
});
