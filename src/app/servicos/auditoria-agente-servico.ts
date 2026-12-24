import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { FiltroAuditoria, PaginaAuditoria } from '../model/AuditoriaAgente';

@Injectable({
  providedIn: 'root'
})
export class AuditoriaAgenteServico {

  constructor(private http: HttpClient) { }

  public consultar(filtro: FiltroAuditoria, pagina: number): Observable<PaginaAuditoria> {
    let params = new HttpParams().set('pagina', pagina);
    for (const [nome, valor] of Object.entries(filtro)) {
      if (valor.trim()) {
        params = params.set(nome, valor.trim());
      }
    }
    return this.http.get<PaginaAuditoria>(environment.apiURL + '/agente/auditoria', { params });
  }
}
