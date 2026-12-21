import { MessageCircle, Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { EMPRESA, linkWhatsapp } from '@/shared/constants/empresa'
import { cn } from '@/lib/utils'

/* No celular vira uma barra fixa (ligar + orçar); em telas maiores, o botão redondo. */
export function WhatsappFlutuante() {
    return (
        <>
            <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-white/10 bg-navy/90 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
                <a
                    href={`tel:+${EMPRESA.whatsapp}`}
                    aria-label="Ligar"
                    className={cn(buttonVariants({ variant: 'outline-light', size: 'lg' }), 'w-12 shrink-0 px-0')}
                >
                    <Phone />
                </a>
                <a
                    href={linkWhatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: 'whatsapp', size: 'lg' }), 'flex-1')}
                >
                    <MessageCircle />
                    Pedir orçamento
                </a>
            </div>

            <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conversar no WhatsApp"
                className="fixed bottom-5 right-5 z-50 hidden size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:grid"
            >
                <MessageCircle className="size-7" />
                <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp opacity-25 motion-reduce:hidden" />
            </a>
        </>
    )
}
