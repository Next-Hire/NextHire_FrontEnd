// src/service/anotacaoService.ts
import { api } from './api'; // ajuste para o caminho do seu client Axios autenticado
import { anotacaoPOST, ListarAnotacaoResponse } from '@/@types/anotacao';


export const anotacaoService = {

  async adicionarAnotacao(payload: anotacaoPOST): Promise<ListarAnotacaoResponse> {
    const { data } = await api.post<ListarAnotacaoResponse>('Anotacao', payload);
    return data;
  }
}