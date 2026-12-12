import { afterNextRender, computed, Directive, ElementRef, inject, input, linkedSignal } from '@angular/core';

const PLACEHOLDER = '/jairo-rocha.webp';

@Directive({
  selector: 'img[appFotoImovel]',
  host: {
    '[attr.src]': 'url()',
    '[class.foto-imovel-placeholder]': 'url() === placeholder',
    '(error)': 'usarProximaFoto()',
  },
})
export class FotoImovel {
  readonly appFotoImovel = input<string | undefined>();
  readonly fotoOriginal = input<string | undefined>();
  protected readonly placeholder = PLACEHOLDER;

  private readonly fontes = computed(() => [...new Set(
    [this.appFotoImovel(), this.fotoOriginal(), PLACEHOLDER].filter(Boolean),
  )]);
  private readonly posicao = linkedSignal({ source: this.fontes, computation: () => 0 });
  protected readonly url = computed(() => this.fontes()[this.posicao()]);

  constructor() {
    const imagem = inject(ElementRef<HTMLImageElement>).nativeElement;
    afterNextRender(() => {
      if (imagem.complete && imagem.currentSrc && imagem.naturalWidth === 0) {
        this.usarProximaFoto();
      }
    });
  }

  protected usarProximaFoto(): void {
    const ultima = this.fontes().length - 1;
    this.posicao.update(posicao => Math.min(posicao + 1, ultima));
  }
}
