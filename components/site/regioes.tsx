import { MapPin, Plane, Route } from 'lucide-react'
import { TituloSecao } from '@/components/site/titulo-secao'
import { AEROPORTOS, CIDADES_ATENDIDAS, ESTADOS_VIAGENS, REGIOES_ATENDIDAS } from '@/shared/constants/regioes'
import { EMPRESA } from '@/shared/constants/empresa'

export function Regioes() {
    return (
        <section id="regioes" className="border-y border-border bg-muted/50 py-20 sm:py-24">
            <div className="container">
                <TituloSecao
                    sobretitulo="Regiões que atendemos"
                    titulo={`${EMPRESA.cidadeBase} e toda a Serra Gaúcha`}
                    descricao="Saímos de Farroupilha e atendemos as principais cidades da Serra, com viagens para todo o Rio Grande do Sul, Santa Catarina e Paraná."
                />

                <div className="mt-12 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
                    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                        <div className="flex items-center justify-between gap-4 border-b border-border p-5 sm:p-6">
                            <div className="flex items-center gap-3">
                                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-gold">
                                    <MapPin className="size-5" />
                                </span>
                                <div>
                                    <p className="text-2xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                                        Nossa base
                                    </p>
                                    <h3 className="text-lg font-semibold">
                                        {EMPRESA.cidadeBase} - {EMPRESA.estado}
                                    </h3>
                                </div>
                            </div>
                            <p className="hidden text-right text-sm text-muted-foreground sm:block">
                                <span className="text-xl font-bold tabular-nums text-foreground">
                                    {CIDADES_ATENDIDAS.length}
                                </span>{' '}
                                cidades atendidas
                            </p>
                        </div>

                        <div className="space-y-6 p-5 sm:p-6">
                            {REGIOES_ATENDIDAS.map((regiao) => (
                                <div key={regiao.nome}>
                                    <h4 className="flex items-center gap-3 text-2xs font-bold uppercase tracking-[0.2em] text-primary">
                                        {regiao.nome}
                                        <span className="h-px flex-1 bg-border" aria-hidden="true" />
                                    </h4>
                                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                                        {regiao.cidades.map((cidade) => (
                                            <li key={cidade} className="flex items-center gap-2 text-sm">
                                                <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                                                {cidade}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-5">
                        <div className="rounded-xl bg-navy p-5 text-navy-foreground shadow-sm sm:p-6">
                            <h3 className="flex items-center gap-2 text-base font-semibold">
                                <Plane className="size-5 text-gold" />
                                Transfer para aeroportos
                            </h3>
                            <ul className="mt-4 divide-y divide-white/10">
                                {AEROPORTOS.map((a) => (
                                    <li key={a.sigla} className="flex items-center gap-4 py-3 last:pb-0">
                                        <span className="w-14 shrink-0 font-display text-2xl font-semibold tracking-wide text-gold">
                                            {a.sigla}
                                        </span>
                                        <span className="text-sm leading-tight">
                                            {a.nome}
                                            <span className="mt-0.5 block text-xs text-navy-muted">{a.cidade}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-1 flex-col rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
                            <h3 className="flex items-center gap-2 text-base font-semibold">
                                <Route className="size-5 text-primary" />
                                Viagens pelo Sul
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Viagens para os três estados do Sul.
                            </p>
                            <ul className="mt-auto grid grid-cols-3 gap-2 pt-4">
                                {ESTADOS_VIAGENS.map((estado) => (
                                    <li
                                        key={estado.sigla}
                                        className="rounded-lg border border-border bg-background px-2 py-3 text-center"
                                    >
                                        <span className="block font-display text-xl font-semibold">{estado.sigla}</span>
                                        <span className="mt-0.5 block text-2xs leading-tight text-muted-foreground">
                                            {estado.nome}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
