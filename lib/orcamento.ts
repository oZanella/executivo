export interface DadosOrcamento {
    servico?: string
    origem?: string
    destino?: string
}

const EVENTO = 'orcamento:preencher'

/* Preenche o formulário de agendamento a partir de qualquer botão "orçar" da página. */
export function preencherOrcamento(dados: DadosOrcamento) {
    window.dispatchEvent(new CustomEvent<DadosOrcamento>(EVENTO, { detail: dados }))
}

export function aoPreencherOrcamento(callback: (dados: DadosOrcamento) => void) {
    const ouvir = (e: Event) => callback((e as CustomEvent<DadosOrcamento>).detail)
    window.addEventListener(EVENTO, ouvir)
    return () => window.removeEventListener(EVENTO, ouvir)
}
