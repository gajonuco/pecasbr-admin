export interface AuditoriaAgente {
  id: number;
  criadoEm: string;
  sessionId: string;
  cliente: string | null;
  mensagem: string | null;
  resultados: string | null;
  resposta: string | null;
  acoes: string | null;
  erro: string | null;
  modelo: string | null;
  duracaoMs: number;
}

export interface PaginaAuditoria {
  itens: AuditoriaAgente[];
  total: number;
  pagina: number;
  tamanho: number;
}

export interface FiltroAuditoria {
  de: string;
  ate: string;
  sessao: string;
  cliente: string;
}
