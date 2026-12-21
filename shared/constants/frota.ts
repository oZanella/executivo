export interface Veiculo {
    valor: string
    modelo: string
    marca: string
    ano: number
    cor: string
    corHex: string
    categoria: string
    descricao: string
    passageiros: number
    itens: string[]
    /*
     * Foto em public/. `ilustrativa: true` mostra o selo "Imagem ilustrativa" (foto do modelo, não do carro real).
     * Ao trocar pela foto do carro real, troque `imagem` e marque `ilustrativa: false`.
     * `credito` só é necessário para fotos com licença que exige atribuição (ex.: Wikimedia Commons).
     */
    imagem: string
    /* Mesmo carro sem fundo (WebP transparente, frente para a esquerda), usado na cena animada do topo. */
    recorte: string
    ilustrativa: boolean
    credito?: { autor: string; licenca: string; url: string }
}

export const FROTA: Veiculo[] = [
    {
        valor: 'FASTBACK',
        modelo: 'Fastback',
        marca: 'Fiat',
        ano: 2026,
        cor: 'Azul',
        corHex: '#1f4fa3',
        categoria: 'SUV cupê',
        descricao: 'Mais espaço e conforto para viagens, passeios na Serra e transfer com bagagem.',
        passageiros: 4,
        itens: ['Porta-malas amplo', 'Ar-condicionado', 'Posição de dirigir elevada'],
        imagem: '/frota/fastback.png',
        recorte: '/frota/fastback-recorte.webp',
        ilustrativa: true
    }
]

export const MAX_PASSAGEIROS = Math.max(...FROTA.map((v) => v.passageiros))
