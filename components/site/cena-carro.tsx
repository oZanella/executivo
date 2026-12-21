'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { LinkOrcamento } from '@/components/site/link-orcamento'
import { FROTA } from '@/shared/constants/frota'
import { ROTEIROS } from '@/shared/constants/roteiros'
import { cn } from '@/lib/utils'
import estilos from './cena-carro.module.css'

const VEICULO = FROTA[0]

export function CenaCarro() {
    const cenaRef = useRef<HTMLDivElement>(null)
    const [visivel, setVisivel] = useState(true)
    const [pausada, setPausada] = useState(false)
    const [indice, setIndice] = useState(0)
    const roteiro = ROTEIROS[indice]

    // Fora da tela a animação para, para não gastar bateria
    useEffect(() => {
        const cena = cenaRef.current
        if (!cena) return
        const observador = new IntersectionObserver(([entrada]) => setVisivel(entrada.isIntersecting))
        observador.observe(cena)
        return () => observador.disconnect()
    }, [])

    function inclinar(e: React.PointerEvent<HTMLDivElement>) {
        if (e.pointerType !== 'mouse') return
        const area = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - area.left) / area.width - 0.5
        const y = (e.clientY - area.top) / area.height - 0.5
        e.currentTarget.style.setProperty('--giro-y', `${(x * 4).toFixed(2)}deg`)
        e.currentTarget.style.setProperty('--giro-x', `${(-y * 3).toFixed(2)}deg`)
    }

    function endireitar(e: React.PointerEvent<HTMLDivElement>) {
        e.currentTarget.style.removeProperty('--giro-y')
        e.currentTarget.style.removeProperty('--giro-x')
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-gold/25 bg-navy shadow-2xl shadow-black/50">
            <div
                ref={cenaRef}
                className={estilos.cena}
                data-parada={pausada || !visivel}
                onPointerMove={inclinar}
                onPointerLeave={endireitar}
            >
                <div
                    role="img"
                    aria-label={`${VEICULO.marca} ${VEICULO.modelo} ${VEICULO.cor.toLowerCase()} na estrada, com a serra ao entardecer`}
                    className={estilos.mundo}
                >
                    <div className={estilos.sol} />
                    <div className={cn(estilos.serra, estilos.serraLonge)} />
                    <div className={cn(estilos.serra, estilos.serraPerto)} />
                    <div className={estilos.estrada}>
                        <div className={cn(estilos.linha, estilos.linhaLonge)} />
                        <div className={cn(estilos.linha, estilos.linhaPerto)} />
                    </div>
                    <div className={estilos.mureta} />
                    <div
                        className={estilos.carro}
                        // Cada passagem do carro mostra um roteiro; o target evita contar o balanço, que borbulha
                        onAnimationIteration={(e) => {
                            if (e.target === e.currentTarget) setIndice((i) => (i + 1) % ROTEIROS.length)
                        }}
                    >
                        <div className={estilos.sombra} />
                        <div className={estilos.balanco}>
                            <Image
                                src={VEICULO.recorte}
                                alt=""
                                width={1290}
                                height={581}
                                priority
                                sizes="(min-width: 1024px) 800px, 95vw"
                                className="h-auto w-full"
                            />
                            <span className={estilos.farol} />
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setPausada((v) => !v)}
                    aria-label={pausada ? 'Retomar animação' : 'Pausar animação'}
                    className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-navy/50 text-white/80 backdrop-blur transition-colors hover:bg-navy/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:hidden"
                >
                    {pausada ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div key={indice} className="min-w-0 animate-in fade-in duration-500">
                    <p className="text-2xs font-semibold uppercase tracking-[0.16em] text-gold">{roteiro.tipo}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2.5 text-base font-semibold">
                        {roteiro.origem}
                        <ArrowRight className="size-4 shrink-0 text-gold" aria-label="até" />
                        {roteiro.destino}
                    </p>
                </div>
                <LinkOrcamento
                    dados={roteiro.formulario}
                    className={cn(buttonVariants({ variant: 'gold', size: 'lg' }), 'shrink-0')}
                >
                    Orçar este roteiro
                    <ArrowRight />
                </LinkOrcamento>
            </div>
        </div>
    )
}
