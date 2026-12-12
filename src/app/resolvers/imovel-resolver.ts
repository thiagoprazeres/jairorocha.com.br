import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, map, of, throwError } from 'rxjs';
import { Imovel } from '../interfaces/imovel.interface';
import { ImovelService } from '../services/imovel.service';

export const imovelResolver: ResolveFn<Imovel> = route => {
  const imovelService = inject(ImovelService);
  const router = inject(Router);
  const codigo = route.paramMap.get('codigo');
  const consulta = codigo
    ? imovelService.getImovelPorCodigo(codigo)
    : imovelService.getImovelById(route.paramMap.get('id')!);

  return consulta.pipe(
    catchError(error => error.status === 404 ? of(null) : throwError(() => error)),
    map(imovel => imovel ?? new RedirectCommand(
      router.createUrlTree(['/imoveis/busca'], { queryParams: codigo ? { q: codigo } : {} }),
    )),
  );
};
