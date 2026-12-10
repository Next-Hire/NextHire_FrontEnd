export interface HabilidadeRecebidaSfia {
    habilidadeId: number,
    nome: string,
    codigo: string,
    descricao: string,
    classiicacaoHabilidade: string,
    tipoConceito: string,
    nomesAlternativos: string[]
}

export interface HabilidadeRecebidaBanco {
    habilidadeId: number,
    nome: string,
    codigo: string,
    nivelHabilidade: number,
    descricao?: string | null
}