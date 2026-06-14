export type Locale = "pt" | "en";

export const LOCALES: Locale[] = ["pt", "en"];

export interface Translation {
  nav: { features: string; how: string; faq: string; cta: string };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    socialProof: string;
  };
  logos: { title: string };
  features: {
    title: string;
    subtitle: string;
    items: { icon: string; title: string; text: string }[];
  };
  how: {
    title: string;
    subtitle: string;
    steps: { step: string; title: string; text: string }[];
  };
  waitlist: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successText: string;
    errorGeneric: string;
    errorEmail: string;
    errorDuplicate: string;
    privacy: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { tagline: string; rights: string; contact: string };
}

export const translations: Record<Locale, Translation> = {
  pt: {
    nav: {
      features: "Soluções",
      how: "Como funciona",
      faq: "FAQ",
      cta: "Entrar na lista",
    },
    hero: {
      badge: "Automação com IA para empresas portuguesas",
      title: "Automatize o trabalho repetitivo.",
      titleAccent: "Liberte a sua equipa.",
      subtitle:
        "A FlowGenix cria automações com inteligência artificial à medida do seu negócio — desde atendimento ao cliente a processamento de faturas. Menos tarefas manuais, mais tempo para crescer.",
      ctaPrimary: "Quero entrar na lista de espera",
      ctaSecondary: "Ver soluções",
      socialProof: "Junte-se às empresas portuguesas que já estão na lista.",
    },
    logos: {
      title: "Construído para a realidade das PME portuguesas",
    },
    features: {
      title: "O que automatizamos por si",
      subtitle:
        "Identificamos os processos que consomem mais horas à sua equipa e substituímo-los por fluxos inteligentes.",
      items: [
        {
          icon: "💬",
          title: "Atendimento ao cliente",
          text: "Assistentes de IA que respondem a emails, WhatsApp e chat 24/7, em português, com o tom da sua marca.",
        },
        {
          icon: "🧾",
          title: "Faturas e documentos",
          text: "Leitura automática de faturas, recibos e contratos, com integração direta na sua contabilidade.",
        },
        {
          icon: "📊",
          title: "Relatórios e dados",
          text: "Recolha, organização e resumo automático de dados de várias fontes em relatórios prontos a usar.",
        },
        {
          icon: "🔗",
          title: "Integrações à medida",
          text: "Ligamos as suas ferramentas — CRM, ERP, email, folhas de cálculo — num único fluxo sem esforço.",
        },
        {
          icon: "📅",
          title: "Agendamentos e seguimentos",
          text: "Marcação de reuniões, lembretes e seguimento de leads automáticos, sem ninguém perder tempo.",
        },
        {
          icon: "⚙️",
          title: "Fluxos personalizados",
          text: "Cada negócio é diferente. Desenhamos automações específicas para os seus processos internos.",
        },
      ],
    },
    how: {
      title: "Como funciona",
      subtitle: "Simples, rápido e sem complicações técnicas para si.",
      steps: [
        {
          step: "01",
          title: "Diagnóstico gratuito",
          text: "Analisamos os seus processos e identificamos onde a automação traz mais valor.",
        },
        {
          step: "02",
          title: "Construímos a automação",
          text: "Desenvolvemos e integramos a solução de IA com as suas ferramentas atuais.",
        },
        {
          step: "03",
          title: "Acompanhamento contínuo",
          text: "Monitorizamos, otimizamos e ajustamos para garantir resultados a longo prazo.",
        },
      ],
    },
    waitlist: {
      title: "Entre na lista de espera",
      subtitle:
        "Estamos a lançar em breve. Inscreva-se para garantir acesso prioritário e condições de lançamento exclusivas.",
      name: "Nome",
      namePlaceholder: "O seu nome",
      email: "Email profissional",
      emailPlaceholder: "nome@empresa.pt",
      company: "Empresa",
      companyPlaceholder: "Nome da sua empresa",
      submit: "Garantir o meu lugar",
      submitting: "A enviar...",
      successTitle: "Está na lista! 🎉",
      successText:
        "Obrigado pelo seu interesse. Entraremos em contacto assim que abrirmos as primeiras vagas.",
      errorGeneric: "Ocorreu um erro. Tente novamente.",
      errorEmail: "Por favor introduza um email válido.",
      errorDuplicate: "Este email já está na lista. Até breve!",
      privacy: "Sem spam. Pode cancelar a qualquer momento.",
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        {
          q: "Preciso de conhecimentos técnicos?",
          a: "Não. Tratamos de toda a parte técnica. A sua equipa só precisa de nos dizer que processos quer automatizar.",
        },
        {
          q: "Funciona com as ferramentas que já uso?",
          a: "Sim. Integramos com a maioria dos CRMs, ERPs, plataformas de email, WhatsApp e folhas de cálculo.",
        },
        {
          q: "Os meus dados estão seguros?",
          a: "A segurança e o cumprimento do RGPD são prioridade. Os dados são tratados em conformidade com a legislação europeia.",
        },
        {
          q: "Quanto custa?",
          a: "Os preços dependem do âmbito da automação. Quem entrar na lista de espera terá condições de lançamento especiais.",
        },
      ],
    },
    footer: {
      tagline: "Automação com IA para empresas portuguesas.",
      rights: "Todos os direitos reservados.",
      contact: "Contacto",
    },
  },
  en: {
    nav: {
      features: "Solutions",
      how: "How it works",
      faq: "FAQ",
      cta: "Join the waitlist",
    },
    hero: {
      badge: "AI automation for Portuguese companies",
      title: "Automate the repetitive work.",
      titleAccent: "Free up your team.",
      subtitle:
        "FlowGenix builds AI-powered automations tailored to your business — from customer support to invoice processing. Less manual work, more time to grow.",
      ctaPrimary: "Join the waitlist",
      ctaSecondary: "See solutions",
      socialProof: "Join the Portuguese companies already on the list.",
    },
    logos: {
      title: "Built for the reality of Portuguese SMEs",
    },
    features: {
      title: "What we automate for you",
      subtitle:
        "We pinpoint the processes draining your team's hours and replace them with smart workflows.",
      items: [
        {
          icon: "💬",
          title: "Customer support",
          text: "AI assistants that answer email, WhatsApp and chat 24/7, in Portuguese, in your brand's voice.",
        },
        {
          icon: "🧾",
          title: "Invoices & documents",
          text: "Automatic reading of invoices, receipts and contracts, integrated directly with your accounting.",
        },
        {
          icon: "📊",
          title: "Reports & data",
          text: "Automatic collection, organisation and summaries of data from multiple sources, ready to use.",
        },
        {
          icon: "🔗",
          title: "Custom integrations",
          text: "We connect your tools — CRM, ERP, email, spreadsheets — into a single effortless flow.",
        },
        {
          icon: "📅",
          title: "Scheduling & follow-ups",
          text: "Automatic meeting booking, reminders and lead follow-ups, so no one wastes time.",
        },
        {
          icon: "⚙️",
          title: "Tailored workflows",
          text: "Every business is different. We design automations specific to your internal processes.",
        },
      ],
    },
    how: {
      title: "How it works",
      subtitle: "Simple, fast and no technical hassle for you.",
      steps: [
        {
          step: "01",
          title: "Free assessment",
          text: "We analyse your processes and identify where automation brings the most value.",
        },
        {
          step: "02",
          title: "We build the automation",
          text: "We develop and integrate the AI solution with your current tools.",
        },
        {
          step: "03",
          title: "Ongoing support",
          text: "We monitor, optimise and fine-tune to guarantee long-term results.",
        },
      ],
    },
    waitlist: {
      title: "Join the waitlist",
      subtitle:
        "We're launching soon. Sign up to secure priority access and exclusive launch terms.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Work email",
      emailPlaceholder: "name@company.com",
      company: "Company",
      companyPlaceholder: "Your company name",
      submit: "Secure my spot",
      submitting: "Sending...",
      successTitle: "You're on the list! 🎉",
      successText:
        "Thanks for your interest. We'll reach out as soon as the first spots open up.",
      errorGeneric: "Something went wrong. Please try again.",
      errorEmail: "Please enter a valid email.",
      errorDuplicate: "This email is already on the list. See you soon!",
      privacy: "No spam. Unsubscribe anytime.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Do I need technical knowledge?",
          a: "No. We handle all the technical side. Your team just tells us which processes to automate.",
        },
        {
          q: "Does it work with the tools I already use?",
          a: "Yes. We integrate with most CRMs, ERPs, email platforms, WhatsApp and spreadsheets.",
        },
        {
          q: "Is my data safe?",
          a: "Security and GDPR compliance are a priority. Data is handled in line with European law.",
        },
        {
          q: "How much does it cost?",
          a: "Pricing depends on the scope of the automation. Waitlist members get special launch terms.",
        },
      ],
    },
    footer: {
      tagline: "AI automation for Portuguese companies.",
      rights: "All rights reserved.",
      contact: "Contact",
    },
  },
};
