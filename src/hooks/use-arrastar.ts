import { useEffect, type RefObject } from 'react';
import { Platform, type ScrollViewInstance } from 'react-native';

const MINIMO = 6; // Movimento, em pixels, que separa um arraste de um clique.
const EMBALO = 180; // Quanto a velocidade ao soltar empurra a lista, em milissegundos.

/**
 * Permite puxar uma lista horizontal com o mouse, no site.
 * No toque e no aplicativo nada muda: a rolagem normal já faz isso.
 */
export function useArrastar(ref: RefObject<ScrollViewInstance | null>, passo: number) {
  useEffect(() => {
    if (Platform.OS !== 'web' || !passo) return;
    const trilho = ref.current?.getScrollableNode() as unknown as HTMLElement | null;
    if (!trilho || !window.matchMedia('(pointer: fine)').matches) return;

    let inicioX = 0;
    let inicioRolagem = 0;
    let ultimoX = 0;
    let ultimoTempo = 0;
    let velocidade = 0;
    let pressionado = false;
    let arrastou = false;

    const aoPressionar = (evento: PointerEvent) => {
      if (evento.pointerType !== 'mouse' || evento.button !== 0) return;
      pressionado = true;
      arrastou = false;
      inicioX = ultimoX = evento.clientX;
      inicioRolagem = trilho.scrollLeft;
      ultimoTempo = evento.timeStamp;
      velocidade = 0;
    };

    const aoMover = (evento: PointerEvent) => {
      if (!pressionado) return;
      const distancia = evento.clientX - inicioX;
      if (!arrastou && Math.abs(distancia) < MINIMO) return;
      if (!arrastou) {
        arrastou = true;
        trilho.style.cursor = 'grabbing';
      }
      const tempo = evento.timeStamp - ultimoTempo;
      if (tempo > 0) velocidade = (evento.clientX - ultimoX) / tempo;
      ultimoX = evento.clientX;
      ultimoTempo = evento.timeStamp;
      trilho.scrollLeft = inicioRolagem - distancia;
    };

    const aoSoltar = (evento: PointerEvent) => {
      if (!pressionado) return;
      pressionado = false;
      trilho.style.cursor = 'grab';
      if (!arrastou) return;
      const parado = evento.timeStamp - ultimoTempo > 80;
      const solto = trilho.scrollLeft - (parado ? 0 : velocidade * EMBALO);
      const maximo = trilho.scrollWidth - trilho.clientWidth;
      // Puxar 15% de um cartão já basta para ir ao seguinte.
      const avancou = trilho.scrollLeft > inicioRolagem;
      const cartao = avancou ? Math.ceil(solto / passo - 0.15) : Math.floor(solto / passo + 0.15);
      const destino = Math.max(0, Math.min(cartao * passo, maximo));
      const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ref.current?.scrollTo({ x: destino, animated: !semMovimento });
    };

    // Depois de um arraste, o clique que o navegador dispara não pode abrir o projeto.
    const aoClicar = (evento: MouseEvent) => {
      if (!arrastou) return;
      arrastou = false;
      evento.preventDefault();
      evento.stopPropagation();
    };

    // Impede o navegador de arrastar o link ou a imagem do cartão.
    const aoArrastarElemento = (evento: DragEvent) => evento.preventDefault();

    // O encaixe do navegador brigaria com a mão. Aqui, aoSoltar já para no início de um cartão.
    trilho.style.scrollSnapType = 'none';
    trilho.style.cursor = 'grab';
    trilho.style.userSelect = 'none';
    trilho.addEventListener('pointerdown', aoPressionar);
    trilho.addEventListener('click', aoClicar, true);
    trilho.addEventListener('dragstart', aoArrastarElemento);
    window.addEventListener('pointermove', aoMover);
    window.addEventListener('pointerup', aoSoltar);
    window.addEventListener('pointercancel', aoSoltar);

    return () => {
      trilho.removeEventListener('pointerdown', aoPressionar);
      trilho.removeEventListener('click', aoClicar, true);
      trilho.removeEventListener('dragstart', aoArrastarElemento);
      window.removeEventListener('pointermove', aoMover);
      window.removeEventListener('pointerup', aoSoltar);
      window.removeEventListener('pointercancel', aoSoltar);
    };
  }, [ref, passo]);
}
