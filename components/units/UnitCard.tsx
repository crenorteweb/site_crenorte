import { ArrowRight, Building2, ChevronDown, Navigation, HandCoins } from "lucide-react"
import { TitleBanc } from "../textBanc/TitleBanc"
import { TextBanc } from "../textBanc/TextBanc"
import { REQUEST_URL } from "@/lib/constants"

export type Unit = {
    address?: string
    name: string
    phones: string[]
    /** Cidades/localidades atendidas por esta unidade. */
    localities: string[]
}

type UnitCardProps = {
    unit: Unit
}

export function UnitCard({ unit }: UnitCardProps) {
    return (
        <div className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/30 hover:bg-white/10">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                    <Building2 className="h-5 w-5" />
                </div>
                <TitleBanc as="h3" className="text-base font-bold leading-tight text-white">
                    {unit.name}
                </TitleBanc>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-300">
                <HandCoins className="h-4 w-4 shrink-0 text-brand-accent" />
                <TextBanc as="span">{unit.phones.join(" / ")}</TextBanc>
            </div>

            {unit.address && <TextBanc as="p" className="text-sm text-gray-300">{unit.address}</TextBanc>}

            <a
                href={REQUEST_URL}
                target="_self"
                rel="noopener"
                className="font-banco-amazonia-texto inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-4 py-2.5 text-xs font-black uppercase tracking-wider text-brand-dark transition-all duration-300 hover:scale-[1.02] hover:bg-brand-accent-hover"
            >
                Solicite agora
                <ArrowRight className="h-4 w-4" />
            </a>

            {unit.localities.length > 0 && (
                <details className="group/localities border-t border-white/5 pt-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs text-gray-400 marker:content-none [&::-webkit-details-marker]:hidden">
                        <span className="flex items-center gap-2 font-semibold uppercase tracking-wide">
                            <Navigation className="h-4 w-4 shrink-0 text-brand-accent" />
                            Localidades atendidas ({unit.localities.length})
                        </span>
                        <ChevronDown className="h-4 w-4 shrink-0 text-brand-accent transition-transform duration-200 group-open/localities:rotate-180" />
                    </summary>
                    <div className="flex flex-wrap gap-1.5 pt-3">
                        {unit.localities.map((locality, index) => (
                            <span
                                key={`${locality}-${index}`}
                                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-gray-300"
                            >
                                {locality}
                            </span>
                        ))}
                    </div>
                </details>
            )}
        </div>
    )
}
