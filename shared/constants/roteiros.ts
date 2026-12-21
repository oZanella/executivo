import type { DadosOrcamento } from '@/lib/orcamento'

export interface Roteiro {
    origem: string
    destino: string
    tipo: string
    /* O que o botão "Orçar este roteiro" já deixa preenchido no formulário (`servico` = `valor` em servicos.ts) */
    formulario: DadosOrcamento
}

/* Aparecem na cena do carro no topo do site, um por passagem do carro. */
export const ROTEIROS: Roteiro[] = [
    {
        origem: 'Farroupilha',
        destino: 'Aeroporto Salgado Filho',
        tipo: 'Transfer aeroporto',
        formulario: { servico: 'TRANSFER_AEROPORTO', origem: 'Farroupilha', destino: 'Aeroporto Salgado Filho (POA)' }
    },
    {
        origem: 'Caxias do Sul',
        destino: 'Gramado e Canela',
        tipo: 'Passeio turístico',
        formulario: { servico: 'TRANSFER_TURISTICO', origem: 'Caxias do Sul', destino: 'Gramado e Canela' }
    },
    {
        origem: 'Hotel',
        destino: 'Vale dos Vinhedos',
        tipo: 'Roteiro de vinícolas',
        formulario: { servico: 'TRANSFER_TURISTICO', destino: 'Vale dos Vinhedos' }
    },
    {
        origem: 'Sua empresa',
        destino: 'Reunião com cliente',
        tipo: 'Corporativo',
        formulario: { servico: 'TRANSFER_EMPRESAS' }
    }
]
