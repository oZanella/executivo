import { EMPRESA } from '@/shared/constants/empresa'

/* Cidades atendidas, agrupadas por região. A cidade-base (EMPRESA.cidadeBase) aparece em destaque, fora da lista. */
export const REGIOES_ATENDIDAS = [
    {
        nome: 'Serra Gaúcha',
        cidades: [
            'Caxias do Sul',
            'Bento Gonçalves',
            'Garibaldi',
            'Carlos Barbosa',
            'Flores da Cunha',
            'Nova Pádua',
            'Nova Roma do Sul',
            'Monte Belo do Sul',
            'Pinto Bandeira',
            'São Marcos'
        ]
    },
    {
        nome: 'Região das Hortênsias',
        cidades: ['Gramado', 'Canela', 'Nova Petrópolis']
    },
    {
        nome: 'Capital',
        cidades: ['Porto Alegre']
    }
]

export const CIDADES_ATENDIDAS = [EMPRESA.cidadeBase, ...REGIOES_ATENDIDAS.flatMap((r) => r.cidades)]

export const ESTADOS_VIAGENS = [
    { sigla: 'RS', nome: 'Rio Grande do Sul' },
    { sigla: 'SC', nome: 'Santa Catarina' },
    { sigla: 'PR', nome: 'Paraná' }
]

export const AEROPORTOS = [
    { nome: 'Aeroporto Internacional Salgado Filho', cidade: 'Porto Alegre', sigla: 'POA' },
    { nome: 'Aeroporto Hugo Cantergiani', cidade: 'Caxias do Sul', sigla: 'CXJ' }
]
