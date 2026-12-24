import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { AuditoriaAgenteComponente } from './auditoria-agente';

describe('AuditoriaAgenteComponente', () => {
  let component: AuditoriaAgenteComponente;
  let fixture: ComponentFixture<AuditoriaAgenteComponente>;
  let http: HttpTestingController;

  const consulta = () => http.expectOne(req => req.url.endsWith('/agente/auditoria'));
  const pagina = { itens: [], total: 0, pagina: 0, tamanho: 20 };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriaAgenteComponente],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(AuditoriaAgenteComponente);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    consulta().flush(pagina);
  });

  it('envia somente os filtros preenchidos e volta à primeira página', () => {
    component.primeiro = 40;
    component.filtro.sessao = 'sessao-1';

    component.filtrar();

    const params = consulta().request.params;
    expect(params.get('pagina')).toBe('0');
    expect(params.get('sessao')).toBe('sessao-1');
    expect(params.has('cliente')).toBeFalse();
    http.verify();
  });

  it('mostra um aviso quando a consulta falha', () => {
    component.filtrar();

    consulta().flush('erro', { status: 500, statusText: 'Erro' });

    expect(component.erro()).toContain('Não foi possível');
    expect(component.carregando()).toBeFalse();
  });
});
