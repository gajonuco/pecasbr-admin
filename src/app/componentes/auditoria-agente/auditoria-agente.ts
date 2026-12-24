import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { AuditoriaAgente, FiltroAuditoria } from '../../model/AuditoriaAgente';
import { AuditoriaAgenteServico } from '../../servicos/auditoria-agente-servico';

@Component({
  selector: 'app-auditoria-agente',
  imports: [CommonModule, FormsModule, ButtonModule, TableModule],
  templateUrl: './auditoria-agente.html',
  styleUrl: './auditoria-agente.css'
})
export class AuditoriaAgenteComponente {
  public readonly tamanhoPagina = 20;
  public filtro: FiltroAuditoria = { de: '', ate: '', sessao: '', cliente: '' };
  public primeiro = 0;
  public registros = signal<AuditoriaAgente[]>([]);
  public total = signal(0);
  public carregando = signal(false);
  public erro = signal('');

  constructor(private service: AuditoriaAgenteServico) { }

  public aoMudarPagina(evento: TableLazyLoadEvent): void {
    this.primeiro = evento.first ?? 0;
    this.carregar();
  }

  public filtrar(): void {
    this.primeiro = 0;
    this.carregar();
  }

  private carregar(): void {
    this.carregando.set(true);
    this.erro.set('');
    this.service.consultar(this.filtro, this.primeiro / this.tamanhoPagina).subscribe({
      next: (pagina) => {
        this.registros.set(pagina.itens);
        this.total.set(pagina.total);
        this.carregando.set(false);
      },
      error: () => {
        this.registros.set([]);
        this.total.set(0);
        this.erro.set('Não foi possível consultar a auditoria.');
        this.carregando.set(false);
      }
    });
  }
}
