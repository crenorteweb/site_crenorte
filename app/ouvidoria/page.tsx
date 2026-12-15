"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TitleBanc } from "@/components/textBanc/TitleBanc";
import { TextBanc } from "@/components/textBanc/TextBanc";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowLeft,
  Headset,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  MessageSquareWarning,
  ThumbsUp,
  Lightbulb,
  FileCheck2,
  CheckCircle2,
} from "lucide-react";

const tiposManifestacao = [
  {
    icon: MessageSquareWarning,
    title: "Reclamações",
    description:
      "Relate insatisfações sobre atendimentos, procedimentos ou serviços prestados pelas nossas unidades.",
  },
  {
    icon: ShieldCheck,
    title: "Denúncias",
    description:
      "Comunique condutas inadequadas, cobranças indevidas, suspeitas de fraude ou descumprimento de normas.",
  },
  {
    icon: Lightbulb,
    title: "Sugestões",
    description:
      "Compartilhe ideias e propostas para aprimorarmos nossos processos e o atendimento ao microempreendedor.",
  },
  {
    icon: ThumbsUp,
    title: "Elogios",
    description:
      "Reconheça o bom atendimento e a dedicação dos nossos assessores e equipes nas unidades.",
  },
];

const orientacoesEnvio = [
  "Informe no assunto do e-mail o tipo da manifestação (Ex: Reclamação, Sugestão, Elogio ou Denúncia)",
  "Indique o seu nome completo e telefone de contato (caso deseje receber retorno sobre a solicitação)",
  "Mencione o município e o estado (Unidade) onde ocorreu o atendimento",
  "Descreva a situação com o máximo de detalhes possíveis e, se houver, anexe documentos ou comprovantes",
];

export default function Ouvidoria() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ouvidoria@crenorte.com.br");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-brand-dark font-banco-amazonia-texto text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full bg-brand-main py-12 md:py-20 px-6 md:px-24 overflow-hidden border-b border-white/10">
        <div className="absolute -left-32 -top-32 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl pointer-events-none" />
        <div className="absolute -right-32 -bottom-32 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-6xl relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o Início
          </Link>

          <div className="mb-4">
            <SectionBadge icon={Headset} label="Canal Oficial de Escuta" />
          </div>

          <TitleBanc
            as="h1"
            className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-4"
          >
            Ouvidoria Crenorte
          </TitleBanc>

          <TextBanc className="text-sm md:text-lg text-gray-300 max-w-2xl leading-relaxed">
            A Ouvidoria da Crenorte é um canal aberto, ético e transparente para
            ouvir clientes, parceiros e colaboradores. Sua manifestação nos
            ajuda a garantir um atendimento cada vez mais íntegro, humano e
            eficiente.
          </TextBanc>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="w-full bg-white text-brand-dark py-16 px-6 md:px-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <TitleBanc
              as="h2"
              className="text-2xl md:text-3xl font-black uppercase text-center tracking-tight mb-4 text-brand-dark"
            >
              Como podemos ouvir você?
            </TitleBanc>
            <TextBanc className="text-sm md:text-base text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Todas as mensagens recebidas são analisadas com imparcialidade,
              respeito e confidencialidade pela nossa equipe de Ouvidoria.
            </TextBanc>
          </Reveal>

          {/* Cards de Tipos de Manifestação */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {tiposManifestacao.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={idx} delay={idx * 80}>
                  <div className="h-full rounded-3xl border border-gray-100 bg-gray-50 p-6 shadow-md transition-transform duration-300 hover:-translate-y-1">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-accent/20 text-brand-main">
                      <Icon className="h-6 w-6" />
                    </div>
                    <TitleBanc
                      as="h3"
                      className="text-lg font-black uppercase text-brand-dark mb-2"
                    >
                      {item.title}
                    </TitleBanc>
                    <TextBanc className="text-xs md:text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </TextBanc>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Card de E-mail e Orientações */}
          <Reveal>
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 md:p-12 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Orientações */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-brand-accent/20 text-brand-dark mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-main animate-pulse" />
                      Atendimento Direto
                    </span>
                    <TitleBanc
                      as="h3"
                      className="text-2xl md:text-3xl font-black uppercase text-brand-dark mb-2"
                    >
                      Registre sua Manifestação
                    </TitleBanc>
                    <TextBanc className="text-xs md:text-sm text-gray-600 leading-relaxed">
                      Para agilizar a análise e o retorno da nossa equipe, siga
                      as recomendações abaixo ao enviar seu e-mail para a
                      Ouvidoria:
                    </TextBanc>
                  </div>

                  <div className="bg-white border border-gray-100 p-5 rounded-2xl">
                    <span className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-dark mb-3">
                      <FileCheck2 className="h-4 w-4 text-brand-main" />
                      O que informar no seu e-mail:
                    </span>
                    <ul className="flex flex-col gap-2.5">
                      {orientacoesEnvio.map((orientacao, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-gray-600 font-medium"
                        >
                          <CheckCircle2 className="h-4 w-4 text-brand-main shrink-0 mt-0.5" />
                          <span>{orientacao}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* E-mail e Botão Copiar */}
                  <div className="pt-4 border-t border-gray-200/60 flex flex-col gap-3">
                    <span className="text-xs font-black uppercase tracking-wider text-brand-dark">
                      E-mail oficial da Ouvidoria:
                    </span>
                    <p className="text-xs md:text-sm text-gray-600 font-medium leading-relaxed">
                      Encaminhe sua mensagem para o endereço abaixo (Ex: assunto{" "}
                      <span className="font-semibold text-brand-dark">
                        Ouvidoria - Sugestão / Reclamação - Unidade Pará
                      </span>
                      ):
                    </p>
                    <div className="mt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <div className="flex-1 flex items-center justify-between bg-white border border-gray-200 rounded-full px-5 py-3 text-xs md:text-sm font-bold text-brand-dark">
                        <span className="truncate select-all selection:bg-brand-accent">
                          ouvidoria@crenorte.com.br
                        </span>
                        <Mail className="h-4 w-4 text-brand-main/60 shrink-0 ml-2" />
                      </div>
                      <button
                        onClick={handleCopyEmail}
                        className="flex items-center justify-center gap-2 rounded-full bg-brand-main hover:bg-brand-dark text-white px-6 py-3.5 text-xs md:text-sm font-black uppercase tracking-widest transition-all duration-300 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copiar E-mail
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card de Compromisso e Sigilo */}
                <div className="lg:col-span-5">
                  <div className="rounded-3xl bg-brand-main p-8 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-accent/10 blur-2xl pointer-events-none" />
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-accent text-brand-dark">
                      <ShieldCheck className="h-7 w-7" />
                    </div>
                    <TitleBanc
                      as="h4"
                      className="text-xl font-black uppercase tracking-wide text-white mb-3"
                    >
                      Sigilo e Transparência
                    </TitleBanc>
                    <TextBanc className="text-xs md:text-sm text-white/80 leading-relaxed mb-6">
                      Garantimos total sigilo das informações enviadas e a
                      proteção dos seus dados pessoais, em conformidade com a
                      Lei Geral de Proteção de Dados (LGPD).
                    </TextBanc>
                    <div className="rounded-2xl border border-white/15 bg-brand-dark/50 p-4 text-xs text-white/75 leading-relaxed">
                      <p className="font-bold uppercase tracking-wider text-brand-accent mb-1">
                        Importante:
                      </p>
                      A Crenorte não cobra taxas antecipadas para liberação de
                      microcrédito. Caso identifique qualquer tentativa de
                      golpe, comunique imediatamente nossa Ouvidoria.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
