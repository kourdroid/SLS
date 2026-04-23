import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { RenderBlocks } from '@/components/RenderBlocks'
import type { Page } from '@/payload-types'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

type PageBlock = NonNullable<Page['hero']>[number] | NonNullable<Page['layout']>[number]

export const metadata = {
  title: 'SLS Partner | Expert en Optimisation Logistique & Supply Chain',
  description:
    "Cabinet de conseil spécialisé dans l'optimisation de la supply chain, logistique, solutions 3PL, et digitalisation des processus.",
}

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: 'index',
      },
    },
    depth: 2,
    limit: 1,
    overrideAccess: false,
  })

  const page = result.docs[0] as Page | undefined
  const blocks: PageBlock[] = page
    ? [...(page.hero ?? []), ...(page.layout ?? [])]
    : (getFallbackHomeBlocks() as unknown as PageBlock[])

  return (
    <main className="min-h-screen font-sans">
      <RenderBlocks blocks={blocks} />
    </main>
  )
}

const lexicalFromText = (text: string): SerializedEditorState =>
  (({
    root: {
      type: 'root',
      version: 1,
      indent: 0,
      direction: 'ltr',
      format: '',
      children: [
        {
          type: 'paragraph',
          version: 1,
          indent: 0,
          direction: 'ltr',
          format: '',
          children: [
            {
              type: 'text',
              version: 1,
              mode: 'normal',
              style: '',
              detail: 0,
              format: 0,
              text,
            },
          ],
        },
      ],
    },
  } as unknown) as SerializedEditorState)

const getFallbackHomeBlocks = () => {
  return [
    {
      blockType: 'hero',
      title: 'SLS – SMART LOGISTICS\nSOLUTIONS',
      subtitle:
        "Bien plus qu'un business plan ou des rapports. Nous agissons comme un partenaire d'exécution sur le terrain.",
      titleRich: lexicalFromText('SLS – SMART LOGISTICS\nSOLUTIONS'),
      subtitleRich: lexicalFromText(
        "Bien plus qu'un business plan ou des rapports. Nous agissons comme un partenaire d'exécution sur le terrain.",
      ),
      backgroundImage: { url: '/Hero.png', alt: 'Hero background' },
      overlay: { type: 'solid', opacity: 0.6, color: '#000000' },
      layout: {
        height: 'vh90',
        horizontalAlign: 'left',
        verticalAlign: 'center',
      },
      ctaButtons: [
        { label: 'Demandez votre diagnostic', url: '/contact', variant: 'primary' },
        { label: 'Découvrir nos services', url: '/services', variant: 'secondary' },
      ],
    },
    {
      blockType: 'partners',
      title: 'Ils nous font confiance',
      partners: [
        {
          name: 'LabelTech',
          logo: { url: 'https://placehold.co/200x80/FFFFFF/1A1A1A?text=LABEL+TECH' },
        },
        {
          name: 'Leibinger',
          logo: { url: 'https://placehold.co/200x80/FFFFFF/1A1A1A?text=LEIBINGER' },
        },
        {
          name: 'Partner',
          logo: { url: 'https://placehold.co/200x80/FFFFFF/1A1A1A?text=PARTNER' },
        },
      ],
    },
    {
      blockType: 'companyShowcase',
      heading: 'Qui sommes-nous ?',
      videoThumbnail: {
        url: 'https://images.unsplash.com/photo-1587293852726-0e1d163351ec?q=80&w=2070&auto=format&fit=crop',
      },
      videoUrl: null,
      paragraphs: [
        {
          text: "Forts de plus de 20 ans d'expérience dans la supply chain, nous accompagnons nos clients dans l'optimisation de leurs flux logistiques grâce à des solutions sur mesure, adaptées à leurs enjeux spécifiques.",
        },
        {
          text: "Notre approche repose sur la précision, la rapidité et l'efficacité. En étroite collaboration avec nos partenaires, nous fluidifions les processus, réduisons les coûts opérationnels et améliorons la performance globale de la chaîne d'approvisionnement.",
        },
        {
          text: "Grâce à notre expertise, nous aidons les entreprises à anticiper les évolutions du marché et à renforcer leur compétitivité, en garantissant une logistique fiable, agile et transparente.",
        },
      ],
      cta: { label: 'En savoir plus', url: '/a-propos' },
    },
    {
      blockType: 'servicesTabs',
      heading: 'Nos services',
      subheading: 'Analyse, optimisation et digitalisation des processus logistiques et supply chain',
      tabs: [
        {
          key: 'consulting',
          tabLabel: 'Consulting',
          image: {
            url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
          },
          title: 'CONSULTING',
          subtitle: 'Stratégie et optimisation business',
          description:
            'Optimisez vos opérations, réduisez vos coûts et gagnez en visibilité grâce à une approche logistique structurée et orientée résultats.',
          bullets: [
            { text: 'Pragmatique (terrain avant tout)' },
            { text: 'Mesurable (KPI & résultats)' },
            { text: 'Adaptée à votre activité' },
          ],
          link: { label: 'Voir le détails', url: '/services/consulting' },
        },
        {
          key: '3pl',
          tabLabel: '3PL',
          image: {
            url: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?q=80&w=2070&auto=format&fit=crop',
          },
          title: '3PL',
          subtitle: 'Pilotage et performance',
          description:
            'Structurez votre prestation logistique, sécurisez vos engagements et améliorez la performance opérationnelle.',
          bullets: [
            { text: 'Cadrage des besoins' },
            { text: 'Optimisation des flux' },
            { text: 'Suivi de performance' },
          ],
          link: { label: 'Voir le détails', url: '/services/3pl' },
        },
        {
          key: 'formations',
          tabLabel: 'Formations',
          image: {
            url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop',
          },
          title: 'FORMATIONS',
          subtitle: 'Montée en compétences',
          description:
            'Formez vos équipes aux meilleures pratiques supply chain et logistique, avec une approche terrain et orientée impact.',
          bullets: [
            { text: 'Programmes modulaires' },
            { text: 'Cas pratiques' },
            { text: 'Plans d’actions' },
          ],
          link: { label: 'Voir le détails', url: '/services/formation' },
        },
      ],
    },
    {
      blockType: 'faq',
      heading: 'Questions fréquentes',
      subheading: 'Trouvez rapidement les réponses à vos questions',
      items: [
        {
          question: 'Comment se déroule un premier rendez-vous ?',
          answer:
            "Lors de notre premier échange, nous analysons vos besoins spécifiques, vos processus actuels et vos objectifs pour définir la meilleure approche d'accompagnement.",
        },
        {
          question: 'Proposez-vous des solutions sur mesure ?',
          answer:
            "Absolument. Chaque chaîne d'approvisionnement est unique, c'est pourquoi toutes nos recommandations et stratégies sont personnalisées.",
        },
        {
          question: 'Assurez-vous la formation de nos équipes ?',
          answer:
            'Oui, le transfert de compétences fait partie intégrante de notre approche pour pérenniser les résultats obtenus.',
        },
      ],
    },
    {
      blockType: 'ctaBanner',
      heading: 'Prêt à optimiser votre logistique ?',
      body: 'Contactez nos équipes pour un premier échange et découvrez comment nous pouvons transformer votre supply chain',
      button: { label: 'Contactez-nous', url: '/contact' },
    },
  ]
}
