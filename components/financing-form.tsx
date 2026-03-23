"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import {
  User,
  MapPin,
  Phone,
  Users,
  Briefcase,
  CheckCircle2,
  Loader2,
  Building2,
  CreditCard,
  CalendarDays,
} from "lucide-react";
import { FormSection } from "@/components/form-section";
import { FieldWrapper, FormInput, FormSelect } from "@/components/form-field-item";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { maskCPF, maskPhone, maskCEP, maskCNPJ, maskCNH, maskCurrency, maskDate } from "@/lib/masks";

const FORM_SUBMIT_URL = "https://formsubmit.co/gbr.angelo1998@gmail.com";

interface FormData {
  // Dados Pessoais
  nome: string;
  dataNascimento: string;
  estadoCivil: string;
  rg: string;
  cnh: string;
  orgaoEmissor: string;
  dataEmissao: string;
  naturalidade: string;
  cpf: string;
  filiacao: string;
  // Endereço
  rua: string;
  numero: string;
  bairro: string;
  municipio: string;
  cep: string;
  tempoResidencia: string;
  // Contato
  telefoneResidencial: string;
  celular: string;
  email: string;
  // Referências
  ref1Nome: string;
  ref1Telefone: string;
  ref2Nome: string;
  ref2Telefone: string;
  // Dados bancários
  banco: string;
  agencia: string;
  contaCorrente: string;
  numeroConta: string;
  // Informações Profissionais
  empresa: string;
  cnpj: string;
  empresaRua: string;
  empresaNumero: string;
  empresaBairro: string;
  empresaMunicipio: string;
  empresaCep: string;
  empresaTelefone: string;
  cargo: string;
  dataAdmissao: string;
  renda: string;
}

const initialFormData: FormData = {
  nome: "", dataNascimento: "", estadoCivil: "", rg: "", cnh: "", orgaoEmissor: "",
  dataEmissao: "", naturalidade: "", cpf: "", filiacao: "",
  rua: "", numero: "", bairro: "", municipio: "", cep: "", tempoResidencia: "",
  telefoneResidencial: "", celular: "", email: "",
  ref1Nome: "", ref1Telefone: "", ref2Nome: "", ref2Telefone: "",
  banco: "", agencia: "", contaCorrente: "", numeroConta: "",
  empresa: "", cnpj: "", empresaRua: "", empresaNumero: "", empresaBairro: "",
  empresaMunicipio: "", empresaCep: "", empresaTelefone: "",
  cargo: "", dataAdmissao: "", renda: "",
};

type MaskedField =
  | "cpf"
  | "celular"
  | "telefoneResidencial"
  | "cep"
  | "ref1Telefone"
  | "ref2Telefone"
  | "cnpj"
  | "cnh"
  | "dataNascimento"
  | "dataEmissao"
  | "dataAdmissao"
  | "empresaCep"
  | "empresaTelefone"
  | "renda";

const maskedFields: Record<MaskedField, (v: string) => string> = {
  cpf: maskCPF,
  celular: maskPhone,
  telefoneResidencial: maskPhone,
  cep: maskCEP,
  ref1Telefone: maskPhone,
  ref2Telefone: maskPhone,
  cnpj: maskCNPJ,
  cnh: maskCNH,
  dataNascimento: maskDate,
  dataEmissao: maskDate,
  dataAdmissao: maskDate,
  empresaCep: maskCEP,
  empresaTelefone: maskPhone,
  renda: maskCurrency,
};

const uppercasedFields: ReadonlySet<keyof FormData> = new Set([
  "nome",
  "rg",
  "orgaoEmissor",
  "naturalidade",
  "filiacao",
  "rua",
  "numero",
  "bairro",
  "municipio",
  "tempoResidencia",
  "ref1Nome",
  "ref2Nome",
  "banco",
  "agencia",
  "contaCorrente",
  "numeroConta",
  "empresa",
  "empresaRua",
  "empresaNumero",
  "empresaBairro",
  "empresaMunicipio",
  "cargo",
]);

function parseBRDate(value: string): Date | undefined {
  const [dd, mm, yyyy] = value.split("/");
  const day = Number(dd);
  const month = Number(mm);
  const year = Number(yyyy);
  if (!day || !month || !year) return undefined;
  if (year < 1900 || year > 2100) return undefined;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return undefined;
  return date;
}

function formatBRDate(date: Date): string {
  return date.toLocaleDateString("pt-BR");
}

type DateFieldName = "dataNascimento" | "dataEmissao" | "dataAdmissao";

function DateFieldInput({
  label,
  name,
  value,
  required,
  className,
  error,
  onChange,
  onPickDate,
}: {
  label: string;
  name: DateFieldName;
  value: string;
  required?: boolean;
  className?: string;
  error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onPickDate: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selectedDate = parseBRDate(value);

  return (
    <FieldWrapper label={label} required={required} className={className}>
      <div className="relative">
        <FormInput
          name={name}
          value={value}
          onChange={onChange}
          placeholder="DD/MM/AAAA"
          inputMode="numeric"
          autoComplete="off"
          className="pr-10"
          required={required}
          aria-required={required ? "true" : undefined}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute right-1 top-1/2 -translate-y-1/2"
              aria-label={`Abrir calendário para ${label}`}
            >
              <CalendarDays className="w-4 h-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (!date) return;
                onPickDate(formatBRDate(date));
                setOpen(false);
              }}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      {error && <span className="text-xs text-destructive">{error}</span>}
    </FieldWrapper>
  );
}

export function FinancingForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  function setFieldValue(field: keyof FormData, value: string) {
    const maskFn = maskedFields[field as MaskedField];
    let finalValue = maskFn ? maskFn(value) : value;
    if (uppercasedFields.has(field)) {
      finalValue = finalValue.toLocaleUpperCase("pt-BR");
    }
    setFormData((prev) => ({ ...prev, [field]: finalValue }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setFieldValue(name as keyof FormData, value);
  }

  function validate(): boolean {
    const required: (keyof FormData)[] = [
      "nome",
      "dataNascimento",
      "rg",
      "cpf",
      "celular",
      "email",
      "cargo",
      "renda",
      "rua",
      "numero",
      "bairro",
      "municipio",
      "cep",
      "tempoResidencia",
    ];
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    required.forEach((field) => {
      if (!formData[field].trim()) {
        newErrors[field] = "Campo obrigatório";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const body = new FormData();
      body.append("_captcha", "false");
      body.append("_subject", "Nova Ficha de Financiamento");
      Object.entries(formData).forEach(([key, value]) => {
        body.append(key, value);
      });

      const res = await fetch(FORM_SUBMIT_URL, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSuccess(true);
        setFormData(initialFormData);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        throw new Error("Falha no envio");
      }
    } catch {
      alert("Erro ao enviar o formulário. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
          <CheckCircle2 className="w-10 h-10 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Ficha enviada com sucesso!</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
            Seus dados foram recebidos. Entraremos em contato em breve.
          </p>
        </div>
        <button
          onClick={() => setSuccess(false)}
          className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Preencher nova ficha
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-6">

        {/* Dados Pessoais */}
        <FormSection
          title="Dados Pessoais"
          subtitle="Informações de identificação do solicitante"
          icon={<User className="w-4 h-4" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldWrapper label="Nome completo" required className="md:col-span-2">
              <FormInput
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Seu nome completo"
                required
                aria-required="true"
              />
              {errors.nome && <span className="text-xs text-destructive">{errors.nome}</span>}
            </FieldWrapper>

            <DateFieldInput
              label="Data de Nascimento"
              name="dataNascimento"
              value={formData.dataNascimento}
              required
              error={errors.dataNascimento}
              onChange={handleChange}
              onPickDate={(value) => setFieldValue("dataNascimento", value)}
            />

            <FieldWrapper label="Estado Civil">
              <FormSelect name="estadoCivil" value={formData.estadoCivil} onChange={handleChange} placeholder="Selecione">
                <option value="Solteiro">Solteiro(a)</option>
                <option value="Casado">Casado(a)</option>
                <option value="Divorciado">Divorciado(a)</option>
                <option value="Viúvo">Viúvo(a)</option>
              </FormSelect>
            </FieldWrapper>

            <FieldWrapper label="CPF" required>
              <FormInput
                name="cpf"
                value={formData.cpf}
                onChange={handleChange}
                placeholder="000.000.000-00"
                inputMode="numeric"
                required
                aria-required="true"
              />
              {errors.cpf && <span className="text-xs text-destructive">{errors.cpf}</span>}
            </FieldWrapper>

            <FieldWrapper label="Naturalidade">
              <FormInput name="naturalidade" value={formData.naturalidade} onChange={handleChange} placeholder="Cidade de nascimento" />
            </FieldWrapper>

            <FieldWrapper label="RG" required>
              <FormInput
                name="rg"
                value={formData.rg}
                onChange={handleChange}
                placeholder="Número do RG"
                required
                aria-required="true"
              />
              {errors.rg && <span className="text-xs text-destructive">{errors.rg}</span>}
            </FieldWrapper>

            <FieldWrapper label="CNH (opcional)">
              <FormInput
                name="cnh"
                value={formData.cnh}
                onChange={handleChange}
                placeholder="00000000000"
                inputMode="numeric"
              />
            </FieldWrapper>

            <FieldWrapper label="Órgão Emissor">
              <FormInput name="orgaoEmissor" value={formData.orgaoEmissor} onChange={handleChange} placeholder="Ex: SSP/SP" />
            </FieldWrapper>

            <DateFieldInput
              label="Data de Emissão do RG"
              name="dataEmissao"
              value={formData.dataEmissao}
              error={errors.dataEmissao}
              onChange={handleChange}
              onPickDate={(value) => setFieldValue("dataEmissao", value)}
            />

            <FieldWrapper label="Filiação" className="md:col-span-2">
              <FormInput name="filiacao" value={formData.filiacao} onChange={handleChange} placeholder="Nome da mãe ou responsável" />
            </FieldWrapper>
          </div>
        </FormSection>

        {/* Endereço */}
        <FormSection
          title="Endereço Residencial"
          subtitle="Dados do endereço atual"
          icon={<MapPin className="w-4 h-4" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldWrapper label="Rua / Logradouro" required className="md:col-span-2">
              <FormInput
                name="rua"
                value={formData.rua}
                onChange={handleChange}
                placeholder="Nome da rua ou avenida"
                required
                aria-required="true"
              />
              {errors.rua && <span className="text-xs text-destructive">{errors.rua}</span>}
            </FieldWrapper>

            <FieldWrapper label="Número" required>
              <FormInput
                name="numero"
                value={formData.numero}
                onChange={handleChange}
                placeholder="Nº"
                required
                aria-required="true"
              />
              {errors.numero && <span className="text-xs text-destructive">{errors.numero}</span>}
            </FieldWrapper>

            <FieldWrapper label="Bairro" required>
              <FormInput
                name="bairro"
                value={formData.bairro}
                onChange={handleChange}
                placeholder="Bairro"
                required
                aria-required="true"
              />
              {errors.bairro && <span className="text-xs text-destructive">{errors.bairro}</span>}
            </FieldWrapper>

            <FieldWrapper label="Município" required>
              <FormInput
                name="municipio"
                value={formData.municipio}
                onChange={handleChange}
                placeholder="Cidade"
                required
                aria-required="true"
              />
              {errors.municipio && <span className="text-xs text-destructive">{errors.municipio}</span>}
            </FieldWrapper>

            <FieldWrapper label="CEP" required>
              <FormInput
                name="cep"
                value={formData.cep}
                onChange={handleChange}
                placeholder="00000-000"
                inputMode="numeric"
                required
                aria-required="true"
              />
              {errors.cep && <span className="text-xs text-destructive">{errors.cep}</span>}
            </FieldWrapper>

            <FieldWrapper label="Tempo de Residência" required className="md:col-span-2">
              <FormInput
                name="tempoResidencia"
                value={formData.tempoResidencia}
                onChange={handleChange}
                placeholder="Ex: 3 anos"
                required
                aria-required="true"
              />
              {errors.tempoResidencia && <span className="text-xs text-destructive">{errors.tempoResidencia}</span>}
            </FieldWrapper>
          </div>
        </FormSection>

        {/* Contato */}
        <FormSection
          title="Contato"
          subtitle="Formas de contato do solicitante"
          icon={<Phone className="w-4 h-4" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldWrapper label="Telefone Residencial">
              <FormInput
                name="telefoneResidencial"
                type="tel"
                value={formData.telefoneResidencial}
                onChange={handleChange}
                placeholder="(00) 0000-0000"
                inputMode="tel"
              />
            </FieldWrapper>

            <FieldWrapper label="Celular" required>
              <FormInput
                name="celular"
                type="tel"
                value={formData.celular}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                inputMode="tel"
                required
                aria-required="true"
              />
              {errors.celular && <span className="text-xs text-destructive">{errors.celular}</span>}
            </FieldWrapper>

            <FieldWrapper label="E-mail" required className="md:col-span-2">
              <FormInput
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                required
                aria-required="true"
              />
              {errors.email && <span className="text-xs text-destructive">{errors.email}</span>}
            </FieldWrapper>
          </div>
        </FormSection>

        {/* Fontes de Referência */}
        <FormSection
          title="Fontes de Referência e Dados Bancários"
          subtitle="Referências pessoais e informações bancárias"
          icon={<Users className="w-4 h-4" />}
          headerRight={
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="rounded-full text-xs font-semibold"
                  aria-label="Informações sobre fontes de referência"
                >
                  i
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left" sideOffset={10} className="max-w-xs py-2.5 leading-snug">
                <div className="space-y-2">
                  <p>
                    “Fontes de referência” são contatos que o banco/financeira pode consultar para confirmar suas
                    informações.
                  </p>
                  <div>
                    <p className="font-semibold">Importante:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Não são fiadores nem responsáveis pela dívida.</li>
                      <li>Servem apenas como contato de verificação.</li>
                      <li>Podem ser amigos, colegas, ex-chefe ou vizinho de confiança.</li>
                    </ul>
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>
          }
        >
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Referência 1</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldWrapper label="Nome">
                  <FormInput name="ref1Nome" value={formData.ref1Nome} onChange={handleChange} placeholder="Nome da referência" />
                </FieldWrapper>
                <FieldWrapper label="Telefone Fixo">
                  <FormInput
                    name="ref1Telefone"
                    type="tel"
                    value={formData.ref1Telefone}
                    onChange={handleChange}
                    placeholder="(00) 0000-0000"
                    inputMode="tel"
                  />
                </FieldWrapper>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Referência 2</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldWrapper label="Nome">
                  <FormInput name="ref2Nome" value={formData.ref2Nome} onChange={handleChange} placeholder="Nome da referência" />
                </FieldWrapper>
                <FieldWrapper label="Telefone Fixo">
                  <FormInput
                    name="ref2Telefone"
                    type="tel"
                    value={formData.ref2Telefone}
                    onChange={handleChange}
                    placeholder="(00) 0000-0000"
                    inputMode="tel"
                  />
                </FieldWrapper>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                <CreditCard className="w-3.5 h-3.5" /> Dados Bancários
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldWrapper label="Banco" className="md:col-span-2">
                  <FormInput name="banco" value={formData.banco} onChange={handleChange} placeholder="Nome do banco" />
                </FieldWrapper>
                <FieldWrapper label="Agência">
                  <FormInput name="agencia" value={formData.agencia} onChange={handleChange} placeholder="Número da agência" inputMode="numeric" />
                </FieldWrapper>
                <FieldWrapper label="Conta Corrente">
                  <FormInput name="contaCorrente" value={formData.contaCorrente} onChange={handleChange} placeholder="Tipo de conta" />
                </FieldWrapper>
                <FieldWrapper label="Número da Conta">
                  <FormInput name="numeroConta" value={formData.numeroConta} onChange={handleChange} placeholder="000000-0" inputMode="numeric" />
                </FieldWrapper>
              </div>
            </div>
          </div>
        </FormSection>

        {/* Informações Profissionais */}
        <FormSection
          title="Informações Profissionais"
          subtitle="Dados do empregador e renda"
          icon={<Briefcase className="w-4 h-4" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldWrapper label="Empresa / Empregador" className="md:col-span-2">
              <FormInput name="empresa" value={formData.empresa} onChange={handleChange} placeholder="Razão social da empresa" />
            </FieldWrapper>

            <FieldWrapper label="CNPJ">
              <FormInput
                name="cnpj"
                value={formData.cnpj}
                onChange={handleChange}
                placeholder="00.000.000/0000-00"
                inputMode="numeric"
              />
            </FieldWrapper>

            <FieldWrapper label="Telefone da Empresa">
              <FormInput
                name="empresaTelefone"
                type="tel"
                value={formData.empresaTelefone}
                onChange={handleChange}
                placeholder="(00) 0000-0000"
                inputMode="tel"
              />
            </FieldWrapper>

            <FieldWrapper label="Rua / Logradouro" className="md:col-span-2">
              <FormInput name="empresaRua" value={formData.empresaRua} onChange={handleChange} placeholder="Endereço da empresa" />
            </FieldWrapper>

            <FieldWrapper label="Número">
              <FormInput name="empresaNumero" value={formData.empresaNumero} onChange={handleChange} placeholder="Nº" />
            </FieldWrapper>

            <FieldWrapper label="Bairro">
              <FormInput name="empresaBairro" value={formData.empresaBairro} onChange={handleChange} placeholder="Bairro" />
            </FieldWrapper>

            <FieldWrapper label="Município">
              <FormInput name="empresaMunicipio" value={formData.empresaMunicipio} onChange={handleChange} placeholder="Cidade" />
            </FieldWrapper>

            <FieldWrapper label="CEP">
              <FormInput
                name="empresaCep"
                value={formData.empresaCep}
                onChange={handleChange}
                placeholder="00000-000"
                inputMode="numeric"
              />
            </FieldWrapper>

            <FieldWrapper label="Cargo / Função" required>
              <FormInput
                name="cargo"
                value={formData.cargo}
                onChange={handleChange}
                placeholder="Ex: Analista, Gerente..."
                required
                aria-required="true"
              />
              {errors.cargo && <span className="text-xs text-destructive">{errors.cargo}</span>}
            </FieldWrapper>

            <DateFieldInput
              label="Data de Admissão"
              name="dataAdmissao"
              value={formData.dataAdmissao}
              error={errors.dataAdmissao}
              onChange={handleChange}
              onPickDate={(value) => setFieldValue("dataAdmissao", value)}
            />

            <FieldWrapper label="RENDA MENSAL BRUTA" required className="md:col-span-2">
              <FormInput
                name="renda"
                value={formData.renda}
                onChange={handleChange}
                placeholder="R$ 0,00"
                inputMode="numeric"
                required
                aria-required="true"
              />
              {errors.renda && <span className="text-xs text-destructive">{errors.renda}</span>}
            </FieldWrapper>
          </div>
        </FormSection>

        {/* Submit */}
        <div className="flex flex-col items-center gap-3 pt-2 pb-6">
          <p className="text-xs text-muted-foreground text-center max-w-sm">
            Ao enviar, você confirma que todas as informações fornecidas são verdadeiras.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full max-w-sm h-12 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-primary/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Building2 className="w-4 h-4" />
                Enviar Ficha
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
