'use client'

import { preencherOrcamento, type DadosOrcamento } from '@/lib/orcamento'

interface LinkOrcamentoProps {
    dados: DadosOrcamento
    className?: string
    children: React.ReactNode
}

/* Leva ao formulário de agendamento já com os dados preenchidos. */
export function LinkOrcamento({ dados, className, children }: LinkOrcamentoProps) {
    return (
        <a href="#formulario" onClick={() => preencherOrcamento(dados)} className={className}>
            {children}
        </a>
    )
}
