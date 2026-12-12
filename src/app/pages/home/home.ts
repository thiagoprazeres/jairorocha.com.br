import {
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  OnInit,
  ChangeDetectionStrategy,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
// import { AsyncPipe, JsonPipe } from '@angular/common';
import { Imoveis } from '../imoveis/imoveis';
//import { Observable } from 'rxjs';
//import { imoveis } from '../../data/imoveis.data';
import { Imovel } from '../../interfaces/imovel.interface';
import { CurrencyPipe } from '@angular/common';
import { register } from 'swiper/element/bundle';
import { ActivatedRoute, Router } from '@angular/router';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ImovelService } from '../../services/imovel.service';
import { sugestoesDeBusca } from '../imoveis/busca/sugestoes';
import { FotoImovel } from '../../directives/foto-imovel';
import { urlImovel } from '../../utils/url-imovel';

register();
@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, Imoveis, FotoImovel],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.css',
})
export class Home implements OnInit {
  protected readonly urlImovel = urlImovel;

  spaceBetween = 10;
  imoveis: Imovel[] | null = null;
  imoveisDestaqueBanner: Imovel[] | null = null;
  imoveisDestaque: Imovel[] | null = null;

  private readonly destroyRef = inject(DestroyRef);
  private readonly imovelService = inject(ImovelService);
  private carregandoSugestoes = false;
  private readonly catalogo = signal<Imovel[] | null>(null);
  private readonly destaques = signal<Imovel[]>([]);
  protected readonly sugestoes = computed(() => sugestoesDeBusca(this.catalogo() ?? this.destaques()));

  protected carregarSugestoes(): void {
    if (this.carregandoSugestoes || this.catalogo() !== null) return;
    this.carregandoSugestoes = true;

    this.imovelService.getAllImoveis().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: imoveis => this.catalogo.set(imoveis),
      error: () => { this.carregandoSugestoes = false; },
    });
  }

  constructor(private route: ActivatedRoute, private router: Router) {}

  buscar(event: Event, termo: string, negocio: string): void {
    event.preventDefault();
    void this.router.navigate(['/imoveis/busca'], {
      queryParams: { q: termo.trim() || null, negocio: negocio || null },
    });
  }

  ngOnInit(): void {
    this.route.data.subscribe((data: any) => {
      this.destaques.set(data['imoveis']);
      this.imoveis =
        data['imoveis'].filter(
          (imovel: Imovel) => imovel.urlFotoDestaque !== '',
        ) || null;
      this.imoveisDestaqueBanner =
        data['imoveis'].filter(
          (imovel: Imovel) =>
            imovel.urlFotoDestaque !== '' && imovel.destaquebanner === '1',
        ) || null;
      this.imoveisDestaque =
        data['imoveis'].filter(
          (imovel: Imovel) =>
            imovel.urlFotoDestaque !== '' && imovel.destaque === '1',
        ) || null;
    });
  }
}
