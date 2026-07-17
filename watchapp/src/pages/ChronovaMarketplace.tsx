import { motion } from 'motion/react'
import {
  ChevronRight,
  Clock3,
  Gem,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const collections = [
  {
    title: 'Imperial Heritage',
    subtitle: 'Limited micro-rotor craftsmanship',
    image:
      'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=900&auto=format&fit=crop&q=80',
  },
  {
    title: 'Midnight Ocean',
    subtitle: 'Diver editions with ceramic bezels',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&auto=format&fit=crop&q=80',
  },
  {
    title: 'Noir Atelier',
    subtitle: 'Stealth silhouettes for modern connoisseurs',
    image:
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=900&auto=format&fit=crop&q=80',
  },
]

const featuredWatches = [
  {
    name: 'Aurelia Grand Tour',
    price: '$24,900',
    tag: 'New arrival',
    image:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&auto=format&fit=crop&q=80',
  },
  {
    name: 'Vesper Tourbillon',
    price: '$41,600',
    tag: 'Bespoke',
    image:
      'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=900&auto=format&fit=crop&q=80',
  },
  {
    name: 'Monarch Chronograph',
    price: '$18,300',
    tag: 'Best seller',
    image:
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&auto=format&fit=crop&q=80',
  },
]

const stats = [
  { value: '98.7%', label: 'Client satisfaction' },
  { value: '24/7', label: 'Private concierge support' },
  { value: '40+', label: 'Global showcase lounges' },
  { value: '5y', label: 'International warranty' },
]

const testimonials = [
  {
    quote:
      'Chronova delivered a shopping experience that felt as refined as the watches themselves.',
    author: 'Aurelia Vance',
    role: 'Private collector',
  },
  {
    quote:
      'Every detail felt intentional—from the first consultation to the white-glove delivery.',
    author: 'Marcus Bell',
    role: 'Luxury advisor',
  },
]

const newsItems = [
  {
    title: 'Why collectors are choosing titanium cases in 2026',
    blurb: 'A look at the materials shaping the next generation of horology.',
  },
  {
    title: 'Inside the atelier: hand-finished complications',
    blurb: 'Discover the craftsmanship behind each signature movement.',
  },
]

const faqItems = [
  {
    question: 'Do you offer private appointments?',
    answer: 'Yes. Our advisors can arrange bespoke consultations and private viewings.',
  },
  {
    question: 'Can I reserve a watch before it launches?',
    answer: 'Absolutely. Clients receive early access and concierge support for limited releases.',
  },
  {
    question: 'Are international deliveries available?',
    answer: 'We provide secure global shipping with insured white-glove delivery.',
  },
]

export function ChronovaMarketplace() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.16),_transparent_30%),linear-gradient(135deg,_#050505_0%,_#121212_45%,_#090909_100%)] text-luxury-white">
      <Header />
      <main className="pt-24">
        <section className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-luxury-gold/30 bg-luxury-gold/10 px-4 py-2 text-sm text-luxury-gold">
                <Sparkles className="h-4 w-4" />
                The new standard of luxury timekeeping
              </div>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-heading text-4xl leading-tight sm:text-5xl lg:text-7xl">
                  Chronova brings timeless Swiss craftsmanship to your wrist.
                </h1>
                <p className="max-w-2xl text-lg text-luxury-light-gray/80 sm:text-xl">
                  Discover sculptural design, rare complications, and a concierge-level marketplace tailored for collectors and modern connoisseurs.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg">Explore the collection</Button>
                <Button variant="secondary" size="lg">
                  Book a private consultation
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-luxury-light-gray/70">
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  <ShieldCheck className="h-4 w-4 text-luxury-gold" />
                  Secure authentication
                </span>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  <Gem className="h-4 w-4 text-luxury-gold" />
                  Bespoke finishing
                </span>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  <Clock3 className="h-4 w-4 text-luxury-gold" />
                  White-glove delivery
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-luxury-gold/30 to-transparent blur-3xl" />
              <Card className="relative overflow-hidden border-luxury-gold/30 bg-luxury-black/70 p-3">
                <img
                  src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1400&auto=format&fit=crop&q=80"
                  alt="Luxury Chronova watch showcase"
                  className="h-[520px] w-full rounded-[1.5rem] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-transparent p-8">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl">
                    <p className="text-sm uppercase tracking-[0.3em] text-luxury-gold">Private edition</p>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-semibold">Aurelia Skeleton</p>
                        <p className="text-sm text-luxury-light-gray/80">Swiss chronometer • 42mm</p>
                      </div>
                      <p className="font-heading text-2xl text-luxury-white">$32,400</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-luxury sm:gap-8">
            {['AURELIA', 'MONARCH', 'VINTAGE', 'ORION', 'MERCURY'].map((brand) => (
              <span key={brand} className="text-sm font-semibold uppercase tracking-[0.35em] text-luxury-light-gray/60">
                {brand}
              </span>
            ))}
          </div>
        </section>

        <section id="collections" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-luxury-gold">Curated collections</p>
              <h2 className="mt-2 font-heading text-3xl text-luxury-white sm:text-4xl">
                Signature stories in every case.
              </h2>
            </div>
            <Button variant="ghost" className="w-fit">
              Explore all watches <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {collections.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-luxury-black/60"
              >
                <img src={item.image} alt={item.title} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-luxury-gold">{item.subtitle}</p>
                  <h3 className="mt-3 font-heading text-2xl text-luxury-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-luxury-light-gray/70">
                    Crafted with elevated complications, luminous dials, and understated luxury.
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-luxury-gold">Featured timepieces</p>
              <h2 className="mt-2 font-heading text-3xl text-luxury-white sm:text-4xl">
                The most requested watches this season.
              </h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredWatches.map((watch, index) => (
              <motion.div
                key={watch.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-luxury-gold/20 bg-luxury-charcoal/60">
                  <img src={watch.image} alt={watch.name} className="h-64 w-full object-cover" />
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-luxury-gold/30 px-3 py-1 text-xs uppercase tracking-[0.3em] text-luxury-gold">
                        {watch.tag}
                      </span>
                      <div className="flex items-center gap-1 text-sm text-luxury-gold">
                        <Star className="h-4 w-4 fill-luxury-gold" />
                        4.9
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl text-luxury-white">{watch.name}</h3>
                      <p className="mt-2 text-sm text-luxury-light-gray/70">
                        Sculpted cases, sapphire crystals, and exceptional movement finishing.
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="font-heading text-xl text-luxury-white">{watch.price}</p>
                      <Button size="sm">View piece</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <Card className="border-luxury-gold/20 bg-gradient-to-br from-luxury-charcoal/80 to-luxury-black/80 p-6 sm:p-10">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                  <p className="font-heading text-3xl text-luxury-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-luxury-light-gray/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="border-luxury-gold/20 bg-luxury-charcoal/60 p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-sm uppercase tracking-[0.35em] text-luxury-gold">Client voices</p>
                <h2 className="mt-2 font-heading text-3xl text-luxury-white">Luxury service designed around trust.</h2>
              </div>
              <div className="space-y-4">
                {testimonials.map((item) => (
                  <div key={item.author} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <p className="text-luxury-light-gray/80">“{item.quote}”</p>
                    <div className="mt-4">
                      <p className="font-semibold text-luxury-white">{item.author}</p>
                      <p className="text-sm text-luxury-light-gray/60">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="border-luxury-gold/20 bg-luxury-black/70 p-6">
                <CardHeader className="p-0">
                  <CardTitle>From our journal</CardTitle>
                  <CardDescription>Artful insights into our latest releases.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 p-0 pt-4">
                  {newsItems.map((item) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <h3 className="font-semibold text-luxury-white">{item.title}</h3>
                      <p className="mt-2 text-sm text-luxury-light-gray/70">{item.blurb}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-luxury-gold/20 bg-luxury-black/70 p-6">
                <CardHeader className="p-0">
                  <CardTitle>Frequently asked questions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-0 pt-4">
                  {faqItems.map((item) => (
                    <div key={item.question} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="font-semibold text-luxury-white">{item.question}</p>
                      <p className="mt-2 text-sm text-luxury-light-gray/70">{item.answer}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8">
          <Card className="overflow-hidden border-luxury-gold/20 bg-gradient-to-r from-luxury-charcoal/80 to-luxury-black/80 p-8 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-luxury-gold">Stay connected</p>
                <h2 className="mt-2 font-heading text-3xl text-luxury-white">Receive launch notices and private previews.</h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="rounded-full border border-white/10 bg-black/30 px-4 py-3 text-luxury-white outline-none ring-0 placeholder:text-luxury-light-gray/50"
                />
                <Button>Join the list</Button>
              </div>
            </div>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default ChronovaMarketplace
