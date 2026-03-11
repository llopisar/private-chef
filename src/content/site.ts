import type { FaqItem, GalleryItem, HeroImage, MenuTier, Testimonial } from '@/types/domain';
import type { Locale } from '@/lib/locales';

interface SiteContent {
  heroImage: HeroImage;
  menuTiers: MenuTier[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  gallery: GalleryItem[];
}

const galleryPhotos = {
  platingA:
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1600&q=80',
  platingB:
    'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1600&q=80',
  setupA:
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80',
  setupB:
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
  momentsA:
    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80',
  momentsB:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
  hero:
    'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=2200&q=80'
};

export const siteContent: Record<Locale, SiteContent> = {
  en: {
    heroImage: {
      src: galleryPhotos.hero,
      alt: 'Premium sushi nigiri on a dark stone plate'
    },
    menuTiers: [
      {
        id: 'signature',
        title: 'Signature Omakase',
        subtitle: 'A refined private tasting menu',
        guests: '2-6 guests',
        highlights: ['Seasonal nigiri progression', 'Tableside storytelling', 'Elegant plated finale'],
        note: 'Designed for intimate occasions and premium date nights.'
      },
      {
        id: 'celebration',
        title: 'Celebration Omakase',
        subtitle: 'Expanded sequence for memorable moments',
        guests: '4-10 guests',
        highlights: ['Extended tasting sequence', 'Premium cuts and specials', 'Host guidance for flow'],
        note: 'Best for birthdays, anniversaries, and milestones.'
      },
      {
        id: 'executive',
        title: 'Executive Private Table',
        subtitle: 'Top-tier hosting and bespoke rhythm',
        guests: '4-10 guests',
        highlights: ['Tailored pre-event call', 'Chef-selected reserve ingredients', 'Luxury pacing and presentation'],
        note: 'For clients seeking a bespoke high-end dinner.'
      }
    ],
    testimonials: [
      {
        id: 't1',
        quote: 'The most elegant dinner we have ever hosted at home. Every detail felt personal.',
        author: 'Laura & David',
        occasion: 'Anniversary dinner'
      },
      {
        id: 't2',
        quote: 'Restaurant-level technique with a warmth you never get in a dining room.',
        author: 'Marta G.',
        occasion: 'Birthday celebration'
      },
      {
        id: 't3',
        quote: 'A complete experience, not just a meal. Guests talked about it for weeks.',
        author: 'Andre S.',
        occasion: 'Private gathering'
      }
    ],
    faqs: [
      {
        id: 'f1',
        question: 'How far in advance should I book?',
        answer: 'We recommend 1-3 weeks in advance. Last-minute requests are welcome based on availability.'
      },
      {
        id: 'f2',
        question: 'Can dietary restrictions be accommodated?',
        answer: 'Yes. We confirm allergies and restrictions before finalizing your menu.'
      },
      {
        id: 'f3',
        question: 'How does payment work?',
        answer: 'After approval, we share confirmation details and deposit terms to secure your date.'
      },
      {
        id: 'f4',
        question: 'Where do you provide service?',
        answer: 'We currently cover selected areas nearby. Share your location in the request form.'
      }
    ],
    gallery: [
      {
        id: 'g1',
        category: 'plating',
        title: 'Nigiri Sequence',
        description: 'Seasonal cuts served in progression.',
        image: galleryPhotos.platingA
      },
      {
        id: 'g2',
        category: 'setup',
        title: 'Private Counter Setup',
        description: 'A calm and luxurious table mood.',
        image: galleryPhotos.setupA
      },
      {
        id: 'g3',
        category: 'moments',
        title: 'Shared Celebration',
        description: 'Warm moments between courses.',
        image: galleryPhotos.momentsA
      },
      {
        id: 'g4',
        category: 'plating',
        title: 'Chef Selection',
        description: 'Curated premium ingredients for each guest.',
        image: galleryPhotos.platingB
      },
      {
        id: 'g5',
        category: 'setup',
        title: 'Intimate Atmosphere',
        description: 'Fine dining ambiance in your own space.',
        image: galleryPhotos.setupB
      },
      {
        id: 'g6',
        category: 'moments',
        title: 'Evening Story',
        description: 'A dinner rhythm designed around connection.',
        image: galleryPhotos.momentsB
      }
    ]
  },
  es: {
    heroImage: {
      src: galleryPhotos.hero,
      alt: 'Nigiri premium servido en una mesa elegante'
    },
    menuTiers: [
      {
        id: 'signature',
        title: 'Omakase Signature',
        subtitle: 'Menu de degustacion privado y refinado',
        guests: '2-6 invitados',
        highlights: ['Progresion de nigiri estacional', 'Narrativa en mesa', 'Final emplatado elegante'],
        note: 'Ideal para ocasiones intimas y citas premium.'
      },
      {
        id: 'celebration',
        title: 'Omakase Celebracion',
        subtitle: 'Secuencia ampliada para momentos especiales',
        guests: '4-10 invitados',
        highlights: ['Degustacion extendida', 'Cortes premium y especiales', 'Flujo guiado para anfitrion'],
        note: 'Perfecto para aniversarios y celebraciones.'
      },
      {
        id: 'executive',
        title: 'Mesa Privada Executive',
        subtitle: 'Servicio de alto nivel y ritmo personalizado',
        guests: '4-10 invitados',
        highlights: ['Llamada previa personalizada', 'Ingredientes reserva del chef', 'Presentacion de lujo'],
        note: 'Para clientes que buscan una cena exclusiva.'
      }
    ],
    testimonials: [
      {
        id: 't1',
        quote: 'La cena mas elegante que hemos organizado en casa. Todo fue personal.',
        author: 'Laura y David',
        occasion: 'Cena de aniversario'
      },
      {
        id: 't2',
        quote: 'Tecnica de restaurante y una cercania imposible en un local.',
        author: 'Marta G.',
        occasion: 'Celebracion de cumpleanos'
      },
      {
        id: 't3',
        quote: 'Una experiencia completa, no solo comida. Los invitados la recordaron semanas.',
        author: 'Andre S.',
        occasion: 'Reunion privada'
      }
    ],
    faqs: [
      {
        id: 'f1',
        question: 'Con cuanta antelacion debo reservar?',
        answer: 'Recomendamos 1-3 semanas. Aceptamos solicitudes de ultima hora segun disponibilidad.'
      },
      {
        id: 'f2',
        question: 'Pueden adaptarse a restricciones alimentarias?',
        answer: 'Si. Confirmamos alergias y restricciones antes de cerrar el menu.'
      },
      {
        id: 'f3',
        question: 'Como funciona el pago?',
        answer: 'Tras aprobar la solicitud, compartimos condiciones y deposito para asegurar la fecha.'
      },
      {
        id: 'f4',
        question: 'En que zonas ofrecen servicio?',
        answer: 'Cubrimos zonas seleccionadas cercanas. Comparte tu ubicacion en el formulario.'
      }
    ],
    gallery: [
      {
        id: 'g1',
        category: 'plating',
        title: 'Secuencia Nigiri',
        description: 'Cortes estacionales en progresion.',
        image: galleryPhotos.platingA
      },
      {
        id: 'g2',
        category: 'setup',
        title: 'Montaje Privado',
        description: 'Ambiente sereno y sofisticado.',
        image: galleryPhotos.setupA
      },
      {
        id: 'g3',
        category: 'moments',
        title: 'Momento de Celebracion',
        description: 'Instantes compartidos entre pases.',
        image: galleryPhotos.momentsA
      },
      {
        id: 'g4',
        category: 'plating',
        title: 'Seleccion del Chef',
        description: 'Ingredientes premium elegidos para cada mesa.',
        image: galleryPhotos.platingB
      },
      {
        id: 'g5',
        category: 'setup',
        title: 'Ambiente Intimo',
        description: 'Estetica de alta cocina en tu propio espacio.',
        image: galleryPhotos.setupB
      },
      {
        id: 'g6',
        category: 'moments',
        title: 'Ritmo de la Noche',
        description: 'Una narrativa gastronomica hecha para compartir.',
        image: galleryPhotos.momentsB
      }
    ]
  },
  pt: {
    heroImage: {
      src: galleryPhotos.hero,
      alt: 'Nigiri premium servido numa mesa intimista'
    },
    menuTiers: [
      {
        id: 'signature',
        title: 'Omakase Signature',
        subtitle: 'Menu de degustacao privado e refinado',
        guests: '2-6 convidados',
        highlights: ['Sequencia sazonal de nigiri', 'Narrativa a mesa', 'Final empratado elegante'],
        note: 'Pensado para ocasioes intimistas e noites especiais.'
      },
      {
        id: 'celebration',
        title: 'Omakase Celebration',
        subtitle: 'Sequencia expandida para momentos marcantes',
        guests: '4-10 convidados',
        highlights: ['Degustacao prolongada', 'Cortes premium e especiais', 'Fluxo orientado para anfitriao'],
        note: 'Ideal para aniversarios e celebracoes.'
      },
      {
        id: 'executive',
        title: 'Executive Private Table',
        subtitle: 'Hospitalidade de topo com ritmo bespoke',
        guests: '4-10 convidados',
        highlights: ['Chamada previa personalizada', 'Ingredientes reserva do chef', 'Apresentacao de luxo'],
        note: 'Para clientes que procuram uma experiencia exclusiva.'
      }
    ],
    testimonials: [
      {
        id: 't1',
        quote: 'O jantar mais elegante que recebemos em casa. Cada detalhe foi pessoal.',
        author: 'Laura e David',
        occasion: 'Jantar de aniversario'
      },
      {
        id: 't2',
        quote: 'Tecnica de restaurante com uma proximidade rara.',
        author: 'Marta G.',
        occasion: 'Celebracao de aniversario'
      },
      {
        id: 't3',
        quote: 'Uma experiencia completa, nao apenas uma refeicao.',
        author: 'Andre S.',
        occasion: 'Encontro privado'
      }
    ],
    faqs: [
      {
        id: 'f1',
        question: 'Com quanta antecedencia devo reservar?',
        answer: 'Recomendamos 1-3 semanas. Pedidos de ultima hora sao avaliados consoante disponibilidade.'
      },
      {
        id: 'f2',
        question: 'Conseguem adaptar restricoes alimentares?',
        answer: 'Sim. Confirmamos alergias e restricoes antes da confirmacao final.'
      },
      {
        id: 'f3',
        question: 'Como funciona o pagamento?',
        answer: 'Apos aprovacao, enviamos os termos de confirmacao e sinal para bloquear a data.'
      },
      {
        id: 'f4',
        question: 'Que zonas cobrem?',
        answer: 'Atualmente cobrimos zonas selecionadas proximas. Indique a localizacao no formulario.'
      }
    ],
    gallery: [
      {
        id: 'g1',
        category: 'plating',
        title: 'Sequencia de Nigiri',
        description: 'Cortes sazonais servidos em progressao.',
        image: galleryPhotos.platingA
      },
      {
        id: 'g2',
        category: 'setup',
        title: 'Montagem Privada',
        description: 'Atmosfera serena e sofisticada.',
        image: galleryPhotos.setupA
      },
      {
        id: 'g3',
        category: 'moments',
        title: 'Momento de Celebracao',
        description: 'Momentos partilhados entre servicos.',
        image: galleryPhotos.momentsA
      },
      {
        id: 'g4',
        category: 'plating',
        title: 'Selecao do Chef',
        description: 'Ingredientes premium escolhidos para cada evento.',
        image: galleryPhotos.platingB
      },
      {
        id: 'g5',
        category: 'setup',
        title: 'Ambiente Intimista',
        description: 'Linguagem de fine dining em casa.',
        image: galleryPhotos.setupB
      },
      {
        id: 'g6',
        category: 'moments',
        title: 'Ritmo da Noite',
        description: 'Uma experiencia desenhada para conexao.',
        image: galleryPhotos.momentsB
      }
    ]
  }
};
