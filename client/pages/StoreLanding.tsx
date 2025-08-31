import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MoveRight, ShieldCheck, Truck, CreditCard, Sparkles, Star } from "lucide-react";
import { track } from "@/lib/analytics";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// Product model
type Product = {
  id: string;
  name: string;
  href: string;
  img: string;
  desc: string;
  cat: "forca" | "cardio" | "mobilidade";
};

const PRODUCTS: Product[] = [
  {
    id: "hand-grip",
    name: "Hand Grip 60kg",
    href: "https://movemodefit.com.br/produtos/hand-grip-com-ajuste-fortaleca-suas-maos-de-5kg-a-60kg",
    img: "https://images.pexels.com/photos/6824816/pexels-photo-6824816.jpeg",
    desc: "Pegada forte e progressão de 5 a 60kg.",
    cat: "forca",
  },
  {
    id: "elastico",
    name: "Kit de Elásticos de Resistência",
    href: "https://movemodefit.com.br/produtos/kit-11-elasticos-extensores-treino-funcional-completo-para-academia-ou-em-casa",
    img: "https://cdn.builder.io/api/v1/image/assets%2F715d05704b64457bbdb28975ac4a94a3%2Fc2fe44f9ee714aa6bd5f4d5c838e8114?format=webp&width=800",
    desc: "Funcional completo para treinar em qualquer lugar.",
    cat: "forca",
  },
  {
    id: "corda",
    name: "Corda de Pular Crossfit Speed",
    href: "https://movemodefit.com.br/produtos/corda-de-pular-profissional-28m-velocidade-ajustavel-em-pvc-treino-de-boxe-cardio-e-fitness-para-adultos-e-criancas",
    img: "https://images.pexels.com/photos/439223/pexels-photo-439223.jpeg",
    desc: "Velocidade e precisão para condicionamento extremo.",
    cat: "cardio",
  },
  {
    id: "yoga",
    name: "Tapete de Yoga Premium",
    href: "https://movemodefit.com.br/produtos/tapete-de-guia-de-posicao-para-agachamento-80x35cm-multiuso-para-yoga-pilates-e-treinamento-de-quadril-e-perna",
    img: "https://images.pexels.com/photos/8436582/pexels-photo-8436582.jpeg",
    desc: "Estabilidade e conforto para mobilidade e foco.",
    cat: "mobilidade",
  },
  {
    id: "miofascial",
    name: "Rolo de Liberação Miofascial",
    href: "https://movemodefit.com.br/produtos/rolo-de-massagem-em-cortica-natural-pilates-yoga-e-liberacao-miofascial",
    img: "https://cdn.builder.io/api/v1/image/assets%2F715d05704b64457bbdb28975ac4a94a3%2Fb4bd09bf746a4568b96e68629d59c22f?format=webp&width=800",
    desc: "Recupere rápido e reduza tensões.",
    cat: "mobilidade",
  },
];

function Section({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`container mx-auto px-4 py-12 md:py-16 ${className}`}>{children}</section>
  );
}

export default function StoreLanding() {
  useEffect(() => {
    document.title = "Movemofit | Edição Elegante";
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full blur-3xl" style={{ background: "radial-gradient(60% 60% at 50% 50%, rgba(40,120,255,0.25) 0%, rgba(0,0,0,0) 70%)" }} />
        <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full blur-3xl" style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(0,180,180,0.22) 0%, rgba(0,0,0,0) 70%)" }} />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[32rem] translate-y-1/3 rounded-full blur-3xl" style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(80,120,255,0.18) 0%, rgba(0,0,0,0) 70%)" }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:36px_36px] opacity-[0.06]" />
      </div>
      {/* NAVBAR minimal */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur">
        <Section className="py-2 md:py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/logo-icon.svg" alt="Movemofit" className="h-6 w-auto" />
              <span className="text-lg font-extrabold tracking-tight">movemofit</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://movemodefit.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-elegant px-3 py-1.5 text-sm font-semibold text-elegant-foreground hover:bg-elegant/90"
                onClick={() => track({ action: "nav_loja", category: "ecommerce" })}
              >
                Loja
              </a>
            </div>
          </div>
        </Section>
      </header>

      {/* HERO clean */}
      <Section className="text-center">
        <div className="mx-auto mb-4 h-10 w-28 rounded-full bg-elegant/20" />
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">Performance essencial com acabamento premium</h1>
        <p className="mx-auto mt-4 max-w-2xl text-white/80">Foco no que importa: produtos selecionados para força, cardio e mobilidade. Visual minimalista, resultado máximo.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button variant="elegant" onClick={() => { document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" }); track({ action: "hero_explorar", category: "engagement" }); }}>
            Explorar produtos
          </Button>
          <a
            href="https://movemodefit.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
            onClick={() => track({ action: "hero_loja", category: "ecommerce" })}
          >
            Comprar agora <MoveRight className="h-4 w-4" />
          </a>
        </div>
      </Section>

      {/* PRODUCTS GRID: photos + links only */}
      <Section id="produtos" className="pt-2">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <a
              key={p.id}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track({ action: `produto_${p.id}`, category: "ecommerce" })}
              className="group relative overflow-hidden rounded-2xl glass transition duration-300 hover:ring-1 hover:ring-elegant/50"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 backdrop-blur">
                  <span className="text-sm font-semibold text-white">{p.name}</span>
                  <span className="text-xs text-white/70">{p.desc}</span>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </Section>

      {/* BENEFITS */}
      <Section className="pt-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10 transition hover:ring-elegant/50">
            <ShieldCheck className="h-5 w-5 text-elegant" />
            <h3 className="mt-3 font-semibold">Garantia e suporte</h3>
            <p className="text-sm text-white/70">Atendimento rápido e garantia nos produtos selecionados.</p>
          </div>
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10 transition hover:ring-elegant/50">
            <Truck className="h-5 w-5 text-elegant" />
            <h3 className="mt-3 font-semibold">Envio nacional</h3>
            <p className="text-sm text-white/70">Entrega para todo o Brasil com rastreio.</p>
          </div>
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10 transition hover:ring-elegant/50">
            <CreditCard className="h-5 w-5 text-elegant" />
            <h3 className="mt-3 font-semibold">Pagamento seguro</h3>
            <p className="text-sm text-white/70">Transações protegidas e múltiplas formas de pagamento.</p>
          </div>
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10 transition hover:ring-elegant/50">
            <Sparkles className="h-5 w-5 text-elegant" />
            <h3 className="mt-3 font-semibold">Qualidade premium</h3>
            <p className="text-sm text-white/70">Curadoria de itens duráveis e eficientes.</p>
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="pt-2">
        <h2 className="text-center text-2xl font-bold md:text-3xl">Depoimentos</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10">
            <div className="flex gap-1 text-yellow-300">{[...Array(5)].map((_,i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}</div>
            <p className="mt-3 text-white/85">“Chegou rápido e a qualidade é excelente. O hand grip virou parte do meu dia.”</p>
            <span className="mt-3 block text-sm text-white/60">— Felipe, SP</span>
          </div>
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10">
            <div className="flex gap-1 text-yellow-300">{[...Array(5)].map((_,i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}</div>
            <p className="mt-3 text-white/85">“O kit de elásticos é completo e prático. Ótimo para treinar em casa.”</p>
            <span className="mt-3 block text-sm text-white/60">— Camila, RJ</span>
          </div>
          <div className="glass rounded-2xl p-5 ring-1 ring-white/10">
            <div className="flex gap-1 text-yellow-300">{[...Array(5)].map((_,i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}</div>
            <p className="mt-3 text-white/85">“Design bonito e produtos que realmente entregam resultado.”</p>
            <span className="mt-3 block text-sm text-white/60">— Mariana, SC</span>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="pt-2">
        <h2 className="text-center text-2xl font-bold md:text-3xl">Perguntas frequentes</h2>
        <div className="mx-auto mt-4 max-w-3xl rounded-2xl glass p-4 ring-1 ring-white/10">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger>Como funciona o envio?</AccordionTrigger>
              <AccordionContent>Enviamos para todo o Brasil com código de rastreio. Prazos variam por região.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>Posso trocar ou devolver?</AccordionTrigger>
              <AccordionContent>Sim. Você tem 7 dias corridos a partir do recebimento conforme CDC.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>Os produtos têm garantia?</AccordionTrigger>
              <AccordionContent>Todos possuem garantia contra defeitos de fabricação. Suporte dedicado para te ajudar.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>Quais formas de pagamento?</AccordionTrigger>
              <AccordionContent>Aceitamos cartão, pix e boleto, com parcelamento quando disponível.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Section>

      {/* FINAL CTA minimal */}
      <Section className="pb-24 text-center">
        <div className="mx-auto mb-6 max-w-3xl rounded-3xl glass p-6 ring-1 ring-white/10">
          <p className="text-white/80">Selecionamos apenas o essencial, com acabamento premium e visual moderno. Simples, direto e eficaz.</p>
        </div>
        <h2 className="text-3xl font-bold md:text-4xl">Pronto para começar?</h2>
        <p className="mx-auto mt-2 max-w-2xl text-white/80">Abra a loja oficial e garanta seus essenciais com envio rápido.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href="https://movemodefit.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-elegant px-6 py-3 font-bold text-elegant-foreground hover:bg-elegant/90 btn-ring"
            onClick={() => track({ action: "cta_final_loja", category: "ecommerce" })}
          >
            Ir para a loja
          </a>
          <Button variant="secondary" onClick={() => { document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" }); }}>Ver produtos</Button>
        </div>
      </Section>

      <footer className="border-t border-white/10 py-8 text-center text-white/70">
        <a href="https://movemodefit.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-white">movemofit — Loja Oficial</a>
      </footer>
    </div>
  );
}
