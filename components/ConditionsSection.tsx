"use client";

import { useState, type ReactNode } from "react";
import {
  DollarSign,
  CalendarDays,
  Users,
  UserSquare2,
  Percent,
  Unlock,
  Layers,
  ClipboardList,
  ChevronDown,
  Check,
  type LucideIcon,
} from "lucide-react";
import { TitleBanc } from "./textBanc/TitleBanc";
import { TextBanc } from "./textBanc/TextBanc";
import { Reveal } from "./ui/Reveal";
import { SectionBadge } from "./ui/SectionBadge";

type ConditionCard = {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
  /** Informações extras exibidas no painel quando o usuário clica no card. */
  details?: string[];
};

const modalidades: ConditionCard[] = [
  {
    icon: Users,
    title: "GRUPO SOLIDÁRIO",
    description: "De 3 a 10 pessoas",
    details: [
      "O grupo pode ser formado de 3 até 10 pessoas",
      "Empréstimo de R$ 300 até R$ 10 mil",
    ],
  },
  {
    icon: UserSquare2,
    title: "INDIVIDUAL",
    description: <>Inscritos<br />no CadÚnico</>,
    details: [
      "É preciso ter inscrição no CadÚnico",
      "O CadÚnico deve estar atualizado nos últimos 24 meses",
      "Empréstimo de R$ 300 até R$ 10 mil",
    ],
  },
];

const condicoes: ConditionCard[] = [
  {
    icon: DollarSign,
    title: "ATÉ R$ 10 MIL",
    description: "Capital de giro",
    details: ["Empréstimo de R$ 300 até R$ 10 mil para capital de giro"],
  },
  { icon: CalendarDays, title: "PAGAMENTO", description: "De 03 a 12 vezes" },
  { icon: Percent, title: "TAXA DE JUROS", description: "De 0.5 a 1% ao mês" },
  { icon: Unlock, title: "SEM FIADOR", description: "Sem garantia" },
];

type ConditionCardItemProps = ConditionCard & {
  active: boolean;
  panelId: string;
  onToggle: () => void;
};

function ConditionCardItem({ icon: Icon, title, description, details, active, panelId, onToggle }: ConditionCardItemProps) {
  const expandable = !!details?.length;

  const content = (
    <>
      <span
        className={`mb-3 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 ${
          active ? "bg-brand-accent text-brand-dark" : "bg-brand-dark text-brand-accent"
        }`}
      >
        <Icon className="h-7 w-7" strokeWidth={2} />
      </span>
      <TitleBanc as="span" className="block text-base md:text-lg font-black leading-tight uppercase">
        {title}
      </TitleBanc>
      <TextBanc as="span" className="mt-1 block text-xs font-medium md:text-sm">{description}</TextBanc>
      {expandable && (
        <span
          aria-hidden
          className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider shadow-md transition-all duration-300 md:text-xs ${
            active
              ? "bg-brand-accent text-brand-dark"
              : "bg-brand-dark text-brand-accent group-hover:gap-2.5 group-hover:shadow-lg"
          }`}
        >
          {active ? "Fechar detalhes" : "Ver detalhes"}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${active ? "rotate-180" : "group-hover:translate-y-0.5"}`}
            strokeWidth={3}
          />
        </span>
      )}
    </>
  );

  const base =
    "group relative flex h-full w-full flex-col items-center justify-center rounded-3xl p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl";

  if (!expandable) {
    return <div className={`${base} bg-brand-accent text-brand-dark shadow-brand-accent/20 hover:shadow-brand-accent/30`}>{content}</div>;
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={active}
      aria-controls={panelId}
      className={`${base} cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand-dark ${
        active
          ? "bg-brand-dark text-white shadow-brand-dark/30"
          : "bg-brand-accent text-brand-dark shadow-brand-accent/20 hover:shadow-brand-accent/30"
      }`}
    >
      {content}
    </button>
  );
}

type CardGroupProps = {
  id: string;
  cards: ConditionCard[];
  gridClassName: string;
};

/** Grade de cards em que, ao clicar num card, os detalhes aparecem num painel abaixo da grade. */
function CardGroup({ id, cards, gridClassName }: CardGroupProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const panelId = `${id}-detalhes`;
  const openCard = openIndex !== null ? cards[openIndex] : null;
  const hasExpandable = cards.some((card) => card.details?.length);

  return (
    <>
      <div className={gridClassName}>
        {cards.map((card, index) => (
          <Reveal key={card.title} delay={index * 100} className="h-full">
            <ConditionCardItem
              {...card}
              active={openIndex === index}
              panelId={panelId}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          </Reveal>
        ))}
      </div>

      {hasExpandable && (
        <div
          id={panelId}
          aria-live="polite"
          className={`grid transition-all duration-300 ease-out ${openCard ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            {openCard?.details && (
              <div className="rounded-3xl border border-brand-accent/40 bg-brand-accent/10 p-5 md:p-6">
                <TitleBanc as="h4" className="mb-3 text-sm font-black uppercase tracking-wide text-brand-dark md:text-base">
                  {openCard.title}
                </TitleBanc>
                <ul className="grid gap-2.5 md:grid-cols-2 md:gap-3">
                  {openCard.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-brand-dark">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      <TextBanc as="span" className="text-sm font-medium">{item}</TextBanc>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function ConditionsSection() {
    return (
        <section className="relative w-full overflow-hidden bg-white px-4 py-16 md:py-24">
            <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/5 blur-3xl" />

            <div className="relative mx-auto mb-16 max-w-2xl">
                <Reveal className="mb-10 flex flex-col items-center gap-3 text-center">
                    <SectionBadge icon={Layers} label="Como funciona" variant="light" />
                    <TitleBanc as="h2" className="text-2xl uppercase md:text-3xl font-bold tracking-tight text-brand-dark">
                        Modalidades
                    </TitleBanc>
                    <TextBanc className="text-sm text-gray-500">Toque em um card para ver os detalhes</TextBanc>
                </Reveal>
                <CardGroup id="modalidades" cards={modalidades} gridClassName="grid grid-cols-2 gap-4 md:gap-6 lg:gap-8" />
            </div>
            <div className="relative mx-auto max-w-7xl">
                <Reveal className="mb-10 flex flex-col items-center gap-3 text-center">
                    <SectionBadge icon={ClipboardList} label="Condições" variant="light" />
                    <TitleBanc as="h2" className="text-2xl uppercase md:text-3xl font-bold tracking-tight text-brand-dark">
                        Conheça as condições
                    </TitleBanc>
                </Reveal>
                <CardGroup id="condicoes" cards={condicoes} gridClassName="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 lg:gap-8" />
            </div>
        </section>
    )
}
