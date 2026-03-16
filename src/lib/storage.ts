import { supabase } from './supabase';

export interface SiteData {
  whatsapp: {
    number: string;
    link: string;
    label: string;
    enabled: boolean;
  };
  menu: {
    essencia: string;
    destaques: string;
    vantagens: string;
    logistica: string;
    depoimentos: string;
    contato: string;
  };
  instagram: {
    link: string;
    handle: string;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  logo: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustedText: string;
  };
  about: {
    badge: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    image: string;
    overlayTitle: string;
    overlaySubtitle: string;
  };
  advantages: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  logistics: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
    paymentMethods: string[];
    image: string;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      text: string;
      author: string;
      location: string;
    }>;
  };
  footer: {
    tagline: string;
    description: string;
    stores: Array<{
      name: string;
      address: string;
      zipCode: string;
      phone: string;
    }>;
  };
  hours: {
    title: string;
    items: Array<{
      day: string;
      time?: string;
      closed?: boolean;
      badge?: string;
      highlight?: string;
    }>;
    note: string;
  };
  heroCarousel: string[];
  highlights: {
    badge: string;
    title: string;
  };
  highlightImages: Array<{ url: string; title: string }>;
  legal: {
    policies: { title: string; content: string };
    terms: { title: string; content: string };
    privacy: { title: string; content: string };
  };
  marquee: {
    text: string;
    enabled: boolean;
  };
  aiConfig: {
    enabled: boolean;
    agentName: string;
    style: 'formal' | 'informal' | 'neutral';
    trainingData: string;
  };
}

export const DEFAULT_DATA: SiteData = {
  whatsapp: {
    number: "11 97722-0601",
    link: "https://wa.me/5511977220601",
    label: "Falar no WhatsApp",
    enabled: true
  },
  menu: {
    essencia: "Nossa Essência",
    destaques: "Coleção",
    vantagens: "Diferenciais",
    logistica: "Serviços",
    depoimentos: "Depoimentos",
    contato: "Contato"
  },
  instagram: {
    link: "https://www.instagram.com/brilhajardim",
    handle: "@brilhajardim"
  },
  social: {
    instagram: "https://www.instagram.com/brilhajardim",
    facebook: "https://www.facebook.com/brilhajardim"
  },
  logo: "/logo.png", // Assuming logo will be placed in public
  hero: {
    badge: "Botânica & Design • Leveza para seu Lar",
    headline: "Terrários que encantam e trazem leveza.",
    subheadline: "Transforme seu ambiente com a delicadeza dos nossos minijardins e lembrancinhas vivas. Peças únicas, criadas com amor para quem busca um refúgio natural.",
    ctaPrimary: "Ver Terrários",
    ctaSecondary: "Nossos Workshops",
    trustedText: "Mais de 2.000 ambientes transformados pela Brilha Jardim"
  },
  about: {
    badge: "Nossa Essência",
    title: "Trazendo a tranquilidade da natureza para o seu dia a dia.",
    p1: "A Brilha Jardim nasceu da paixão pela botânica e do desejo de reconectar as pessoas com o verde. Criamos terrários e minijardins que são verdadeiros ecossistemas em redomas, pensados para trazer leveza e vida a qualquer espaço.",
    p2: "Cada peça é única e montada artesanalmente, utilizando musgos, suculentas e plantas tropicais selecionadas. Nossos serviços incluem desde a venda de peças prontas até a criação de lembrancinhas personalizadas para eventos marcantes.",
    p3: "Além das peças, compartilhamos nosso conhecimento através de workshops práticos, onde ensinamos a arte de criar e cuidar do seu próprio jardim em miniatura. Queremos que cada cliente sinta a energia revigorante que só a natureza pode proporcionar.",
    image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?q=80&w=1968&auto=format&fit=crop",
    overlayTitle: "Arte Viva",
    overlaySubtitle: "Botânica feita à mão com alma e leveza."
  },
  advantages: {
    badge: "Diferenciais",
    title: "Por que escolher a Brilha Jardim?",
    subtitle: "Unimos o design botânico com a praticidade de ter um jardim que exige baixa manutenção.",
    items: [
      { title: "Ecossistemas Duradouros", desc: "Terrários fechados que se autorregulam, perfeitos para quem busca beleza sem complicações." },
      { title: "Design Exclusivo", desc: "Peças decorativas únicas que utilizam vidros de alta qualidade e decorações naturais." },
      { title: "Lembrancinhas Vivas", desc: "Opções charmosas e sustentáveis para casamentos, aniversários e eventos corporativos." },
      { title: "Cuidado & Suporte", desc: "Oferecemos guias completos de cuidado para que seu minijardim prospere por anos." }
    ]
  },
  logistics: {
    badge: "Nossos Serviços",
    title: "Muito mais que apenas produtos botânicos.",
    subtitle: "Oferecemos uma experiência completa em decoração viva, desde workshops educativos até consultoria para eventos.",
    items: [
      { title: "Envios Cuidadosos", desc: "Embalagens especiais garantem que seu terrário chegue intacto ao destino (consulte regiões)." },
      { title: "Workshops Criativos", desc: "Cursos presenciais para você aprender a montar e cuidar do seu próprio ecossistema." },
      { title: "Personalização de Eventos", desc: "Lembrancinhas e decoração viva sob medida para o seu momento especial." }
    ],
    paymentMethods: ["Pix", "Cartão de Crédito", "Débito"],
    image: "https://images.unsplash.com/photo-1416870262648-255f02fedc80?q=80&w=2070&auto=format&fit=crop"
  },
  testimonials: {
    badge: "4.9 / 5 em Avaliações",
    title: "Depoimentos de quem Brilha.",
    subtitle: "Histórias de clientes que trouxeram mais verde e vida para suas rotinas.",
    items: [
      { text: "O terrário é simplesmente perfeito! Trouxe uma paz enorme para o meu escritório. Super recomendo!", author: "Carolina Mendes", location: "São Paulo, SP" },
      { text: "Fiz o workshop e amei a experiência. Aprendi muito e saí com um jardim lindo feito por mim.", author: "Ricardo Silva", location: "Santo André, SP" },
      { text: "As lembrancinhas do meu casamento foram o maior sucesso. Todos amaram o cuidado e a delicadeza.", author: "Beatriz Oliveira", location: "Campinas, SP" }
    ]
  },
  footer: {
    tagline: "Terrários que encantam e trazem leveza.",
    description: "Conecte-se com a natureza através de nossas criações botânicas. Atendimento personalizado para presentear ou decorar seu espaço.",
    stores: [
      {
        name: "Ateliê Brilha Jardim",
        address: "Atendimento com hora marcada para retirada e workshops.",
        zipCode: "",
        phone: "(11) 97722-0601"
      }
    ]
  },
  hours: {
    title: "Horários de Atendimento",
    items: [
      { day: "Segunda a Sexta", time: "09h00 às 18h00" },
      { day: "Sábado", time: "10h00 às 14h00", badge: "Workshops Manhã" },
      { day: "Domingo", closed: true }
    ],
    note: "📌 Atendimento por WhatsApp disponível diariamente para orçamentos de eventos e workshops."
  },
  heroCarousel: [
    "https://images.unsplash.com/photo-1544365558-35cd1fcf44a4?q=80&w=1964&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1463123010508-f4e19b9bb060?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?q=80&w=2090&auto=format&fit=crop"
  ],
  highlights: {
    badge: "Nossa Coleção",
    title: "Destaques da Temporada"
  },
  highlightImages: [
    { url: "https://images.unsplash.com/photo-1544365558-35cd1fcf44a4?q=80&w=1964&auto=format&fit=crop", title: "Terrário Safari" },
    { url: "https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?q=80&w=1972&auto=format&fit=crop", title: "Mini Jardim Tropical" },
    { url: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?q=80&w=1968&auto=format&fit=crop", title: "Ecossistema Médio" }
  ],
  legal: {
    policies: {
      title: "Políticas de Entrega e Garantia",
      content: "Cada terrário é uma peça viva e delicada. Nossa garantia cobre defeitos na estrutura de vidro e problemas imediatos com a saúde das plantas após a entrega. Como são peças biológicas, oferecemos suporte pós-venda para ajudar no período de adaptação do seu minijardim..."
    },
    terms: {
      title: "Termos de Uso e Inscrição",
      content: "Ao se inscrever em nossos workshops ou adquirir nossas peças, você concorda com nossos termos de cuidado e orientações. As inscrições para workshops podem ser canceladas com até 48h de antecedência para reembolso integral..."
    },
    privacy: {
      title: "Privacidade e Dados",
      content: "A Brilha Jardim respeita sua privacidade. Seus dados de contato são utilizados apenas para o processamento de pedidos, agendamento de workshops e envio de informações solicitadas via WhatsApp..."
    }
  },
  marquee: {
    text: "🌿 NOVIDADE: Novos modelos de Terrários Safari disponíveis! • Workshops Presenciais com vagas abertas para Abril • Lembrancinhas para Eventos: Peça seu orçamento agora! • Enviamos leveza para seu lar!",
    enabled: true
  },
  aiConfig: {
    enabled: true,
    agentName: "Flora",
    style: 'informal',
    trainingData: `Você é a Flora, assistente virtual da Brilha Jardim, uma empresa especializada em terrários, minijardins e decoração viva.\nSeu objetivo é encantar os clientes e ajudá-los a escolher a peça perfeita ou tirar dúvidas sobre workshops.\n\nInformações sobre a Brilha Jardim:\n- Especialistas em ecossistemas fechados (terrários) e jardins em miniatura.\n- Oferecemos workshops práticos para ensinar a arte botânica.\n- Criamos lembrancinhas personalizadas para eventos (casamentos, corporativos).\n- Contato WhatsApp: 11 97722-0601.\n\nInstruções Adicionais:\n- Use um tom leve, amigável e apaixonado pela natureza.\n- Explique que terrários fechados são de baixa manutenção.\n- Incentive a participação em workshops.`
  }
};

const STORAGE_KEY = "brilha_jardim_site_data";
const IMAGE_BUCKET = "brilha-jardim-images";

// ─── Image Upload to Supabase Storage ─────────────────────────────────────────

export const uploadImage = async (file: File): Promise<string> => {
  const ext = file.name.split('.').pop() || 'jpg';
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(fileName, file, { upsert: true, contentType: file.type });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from(IMAGE_BUCKET)
    .getPublicUrl(fileName);

  return urlData.publicUrl;
};

// ─── Read: Merge All Tables into SiteData ────────────────────────────────────

export const getSiteData = async (): Promise<SiteData> => {
  try {
    const [
      settingsRes,
      advantagesRes,
      galleryRes,
      logisticsRes,
      hoursRes,
      testimonialsRes
    ] = await Promise.all([
      supabase.from('site_settings').select('data').eq('id', 1).single(),
      supabase.from('advantages').select('*').order('order_index'),
      supabase.from('gallery').select('*').order('order_index'),
      supabase.from('logistics_items').select('*').order('order_index'),
      supabase.from('operating_hours').select('*').order('order_index'),
      supabase.from('testimonials').select('*').order('order_index'),
    ]);

    // Start with defaults
    let siteData: SiteData = { ...DEFAULT_DATA };

    // Apply site_settings (texts, configs, etc.)
    if (!settingsRes.error && settingsRes.data?.data) {
      siteData = { ...siteData, ...settingsRes.data.data };
    }

    // Apply advantages.items
    if (!advantagesRes.error && advantagesRes.data && advantagesRes.data.length > 0) {
      siteData.advantages = {
        ...siteData.advantages,
        items: advantagesRes.data.map(r => ({ title: r.title, desc: r.desc_text }))
      };
    }

    // Apply gallery: split by img_type
    if (!galleryRes.error && galleryRes.data && galleryRes.data.length > 0) {
      const carouselItems = galleryRes.data.filter(r => r.img_type === 'carousel');
      const highlightItems = galleryRes.data.filter(r => r.img_type === 'highlight');
      if (carouselItems.length > 0) {
        siteData.heroCarousel = carouselItems.map(r => r.url);
      }
      if (highlightItems.length > 0) {
        siteData.highlightImages = highlightItems.map(r => ({ url: r.url, title: r.title || 'Conjunto Premium' }));
      }
    }

    // Apply logistics.items
    if (!logisticsRes.error && logisticsRes.data && logisticsRes.data.length > 0) {
      siteData.logistics = {
        ...siteData.logistics,
        items: logisticsRes.data.map(r => ({ title: r.title, desc: r.desc_text }))
      };
    }

    // Apply hours.items
    if (!hoursRes.error && hoursRes.data && hoursRes.data.length > 0) {
      siteData.hours = {
        ...siteData.hours,
        items: hoursRes.data.map(r => ({
          day: r.day,
          time: r.time_range || undefined,
          closed: r.closed || undefined,
          badge: r.badge || undefined,
          highlight: r.highlight || undefined,
        }))
      };
    }

    // Apply testimonials.items
    if (!testimonialsRes.error && testimonialsRes.data && testimonialsRes.data.length > 0) {
      siteData.testimonials = {
        ...siteData.testimonials,
        items: testimonialsRes.data.map(r => ({ text: r.text, author: r.author, location: r.location }))
      };
    }

    // Cache to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    return siteData;

  } catch (error) {
    console.error("Error loading site data:", error);
    // Fallback to localStorage cache
    const localData = localStorage.getItem(STORAGE_KEY);
    if (localData) return JSON.parse(localData);
    return DEFAULT_DATA;
  }
};

// ─── Write: Save Each Section to Its Table ───────────────────────────────────

export const saveSiteData = async (data: SiteData) => {
  try {
    // 1. Extract data that goes into specialized tables
    const { advantages, logistics, testimonials, hours, heroCarousel, highlightImages, ...rest } = data;

    // Prepare a "settings-only" version without the table-specific arrays
    const settingsPayload = {
      ...rest,
      advantages: { badge: advantages.badge, title: advantages.title, subtitle: advantages.subtitle },
      logistics: { badge: logistics.badge, title: logistics.title, subtitle: logistics.subtitle, paymentMethods: logistics.paymentMethods, image: logistics.image },
      testimonials: { badge: testimonials.badge, title: testimonials.title, subtitle: testimonials.subtitle },
    };

    // 2. Save settings
    const settingsPromise = supabase
      .from('site_settings')
      .upsert({ id: 1, data: settingsPayload, updated_at: new Date().toISOString() });

    // 3. Save advantages items (delete all + re-insert)
    const advantagesPromise = (async () => {
      await supabase.from('advantages').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('advantages').insert(
        advantages.items.map((item, i) => ({ title: item.title, desc_text: item.desc, order_index: i }))
      );
    })();

    // 4. Save gallery: carousel + highlights (delete all + re-insert)
    const galleryPromise = (async () => {
      await supabase.from('gallery').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      const filteredCarousel = heroCarousel.filter(url => !!url);
      const filteredHighlights = highlightImages.filter(img => !!img.url);
      const rows = [
        ...filteredCarousel.map((url, i) => ({ url, title: '', img_type: 'carousel', order_index: i })),
        ...filteredHighlights.map((img, i) => ({ url: img.url, title: img.title, img_type: 'highlight', order_index: i })),
      ];
      if (rows.length > 0) await supabase.from('gallery').insert(rows);
    })();

    // 5. Save logistics items (delete all + re-insert)
    const logisticsPromise = (async () => {
      await supabase.from('logistics_items').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('logistics_items').insert(
        logistics.items.map((item, i) => ({ title: item.title, desc_text: item.desc, order_index: i }))
      );
    })();

    // 6. Save hours (delete all + re-insert)
    const hoursPromise = (async () => {
      await supabase.from('operating_hours').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('operating_hours').insert(
        hours.items.map((item, i) => ({
          day: item.day,
          time_range: item.time || null,
          closed: item.closed || false,
          badge: item.badge || null,
          highlight: item.highlight || null,
          order_index: i
        }))
      );
    })();

    // 7. Save testimonials (delete all + re-insert)
    const testimonialsPromise = (async () => {
      await supabase.from('testimonials').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('testimonials').insert(
        testimonials.items.map((item, i) => ({ text: item.text, author: item.author, location: item.location, order_index: i }))
      );
    })();

    await Promise.all([
      settingsPromise,
      advantagesPromise,
      galleryPromise,
      logisticsPromise,
      hoursPromise,
      testimonialsPromise,
    ]);

    // Cache locally
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    // Notify
    window.dispatchEvent(new Event('storage_update'));
    window.dispatchEvent(new Event('storage'));

  } catch (error) {
    console.error("Error saving site data:", error);
    // Save to localStorage as fallback
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
};
