import { FinancingForm } from "@/components/financing-form";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <Image
            src="/cleber.logotipo.png"
            alt="Logotipo Cleber"
            width={36}
            height={36}
            className="shrink-0 rounded-md object-contain"
            priority
          />
          <div>
            <h1 className="text-sm font-bold text-foreground leading-tight">
              Ficha de Financiamento
            </h1>
            <p className="text-xs text-muted-foreground">
              Preencha todos os campos para análise de crédito
            </p>
          </div>
        </div>
      </header>

      {/* Hero strip */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 py-5">
          <p className="text-xs font-medium uppercase tracking-widest opacity-70 mb-1">
            Solicitação de Crédito
          </p>
          <h2 className="text-xl font-bold text-balance leading-snug">
            Preencha sua ficha com segurança
          </h2>
          <p className="text-xs opacity-80 mt-1">
            Os campos marcados com{" "}
            <span className="font-bold opacity-100">*</span> são obrigatórios
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        <FinancingForm />
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-4">
        <div className="max-w-3xl mx-auto px-4 py-4 text-center">
          <p className="text-xs text-muted-foreground">
            Suas informações são tratadas com total sigilo e segurança.
          </p>
        </div>
      </footer>
    </main>
  );
}
