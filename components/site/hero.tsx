import Image from 'next/image'
import { ArrowRight, CarFront, MapPin, MessageCircle, ShieldCheck, Users } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { CenaCarro } from '@/components/site/cena-carro'
import { FaixaCidades } from '@/components/site/faixa-cidades'
import { EMPRESA, linkWhatsapp } from '@/shared/constants/empresa'
import { cn } from '@/lib/utils'

const DESTAQUES = [
    { icone: CarFront, texto: 'Fiat Fastback' },
    { icone: Users, texto: 'Até 4 passageiros' },
    { icone: ShieldCheck, texto: 'Segurança em 1º lugar' }
]

export function Hero() {
    return (
        <section id="inicio" className="bg-hero relative overflow-hidden text-navy-foreground">
            {EMPRESA.imagemHero && (
                <>
                    <Image src={EMPRESA.imagemHero} alt="" fill priority className="object-cover opacity-35" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
                </>
            )}

            <div className="container relative py-10">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.16em] text-gold">
                        <MapPin className="size-3.5" />
                        {EMPRESA.cidadeBase} e Serra Gaúcha
                    </p>

                    <h1 className="mt-5 font-display text-4xl font-semibold text-balance sm:text-5xl">
                        Experiência <span className="text-gold-gradient">VIP</span> no seu transporte
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-muted text-pretty">
                        Transfer para aeroportos, passeios turísticos, viagens e transporte para empresas, com
                        carros confortáveis, motorista profissional e pontualidade.
                    </p>

                    <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                        <a
                            href={linkWhatsapp()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(buttonVariants({ variant: 'gold', size: 'lg' }))}
                        >
                            <MessageCircle />
                            Pedir orçamento no WhatsApp
                        </a>
                        <a
                            href="#servicos"
                            className={cn(buttonVariants({ variant: 'outline-light', size: 'lg' }), 'hidden sm:inline-flex')}
                        >
                            Ver serviços
                            <ArrowRight />
                        </a>
                    </div>
                </div>

                <div className="mx-auto mt-8 max-w-5xl">
                    <CenaCarro />
                </div>

                <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
                    {DESTAQUES.map(({ icone: Icone, texto }) => (
                        <li key={texto} className="flex items-center gap-2 text-sm text-navy-foreground/90">
                            <Icone className="size-4 text-gold" />
                            {texto}
                        </li>
                    ))}
                </ul>
            </div>

            <FaixaCidades />
        </section>
    )
}
