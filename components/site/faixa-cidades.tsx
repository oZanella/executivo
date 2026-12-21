import { CIDADES_ATENDIDAS } from '@/shared/constants/regioes'

/* Letreiro decorativo: a lista vai duplicada para o laço emendar. As cidades em texto ficam na seção Regiões. */
export function FaixaCidades() {
    return (
        <div aria-hidden="true" className="overflow-hidden border-t border-white/10 bg-navy py-4 text-navy-muted">
            <div className="flex w-max animate-letreiro hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[...CIDADES_ATENDIDAS, ...CIDADES_ATENDIDAS].map((cidade, i) => (
                    <span
                        key={`${cidade}-${i}`}
                        className="flex items-center whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em]"
                    >
                        <span className="px-6">{cidade}</span>
                        <span className="size-1 rotate-45 bg-gold" />
                    </span>
                ))}
            </div>
        </div>
    )
}
