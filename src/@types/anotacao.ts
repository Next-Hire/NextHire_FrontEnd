export interface anotacaoPOST {
    candidatoId: number,
    conteudo: string,
    gestorId: number
}


export interface ListarAnotacaoResponse {
  anotacaoId: number; 
  candidatoId: number;
  gestorId: number;
  conteudo: string;
  dataCriacao?: string;
}