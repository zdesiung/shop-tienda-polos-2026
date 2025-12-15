import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ShoppingBag, MessageCircle, Truck, Star, ShieldCheck } from "lucide-react"
import { ProductGrid } from "@/components/product-grid"
import { HeroCarousel } from "@/components/hero-carousel"
import { Chatbot } from "@/components/chatbot"

/**
 * HOME – ULTRA PRO VERSION
 * Enfoque: performance, conversión, escalabilidad y UX premium
 */

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-xl border-b">
        <nav className="container mx-auto h-16 px-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-serif tracking-widest">
            ESENCIALES URBANOS
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm tracking-wide">
            <Link href="#shop" className="hover:text-primary transition">Tienda</Link>
            <Link href="#about" className="hover:text-primary transition">Nosotros</Link>
            <Link href="#benefits" className="hover:text-primary transition">Beneficios</Link>
          </div>

          <Button size="icon" variant="ghost" aria-label="Carrito">
            <ShoppingBag className="h-5 w-5" />
          </Button>
        </nav>
      </header>

      {/* ================= HERO ================= */}
      <section className="pt-16">
        <HeroCarousel />
      </section>

      <section className="py-24 px-4 text-center">
        <div className="container mx-auto max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
            Polos Premium<br className="hidden md:block" /> Efecto Vintage
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Streetwear premium diseñado para el hombre moderno. Lavado acid wash, corte oversize y calidad superior.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="px-10">Ver colección</Button>
            <Button size="lg" variant="outline">Guía de tallas</Button>
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section id="shop" className="py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <header className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Nuestra Colección</h2>
            <p className="text-muted-foreground">Diseños atemporales · Producción limitada</p>
          </header>
          <ProductGrid />
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section id="benefits" className="py-24 px-4">
        <div className="container mx-auto grid md:grid-cols-3 gap-10">

          <Feature
            icon={<ShieldCheck className="h-6 w-6" />}
            title="Calidad Premium"
            desc="Algodón pesado, costuras reforzadas y acabado profesional."
          />

          <Feature
            icon={<Star className="h-6 w-6" />}
            title="Diseño Exclusivo"
            desc="Efecto lavado vintage único en cada prenda."
          />

          <Feature
            icon={<Truck className="h-6 w-6" />}
            title="Envíos a Todo Perú"
            desc="Gratis por compras mayores a S/150."
          />

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-24 bg-muted/30 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
          <Image
            src="/images/about-brand.jpg"
            alt="Esenciales Urbanos"
            width={600}
            height={600}
            className="rounded-2xl object-cover"
            priority
          />

          <div>
            <h3 className="text-4xl font-serif mb-6">Nuestra Esencia</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Creamos prendas con identidad urbana, inspiradas en la cultura street y diseñadas para destacar sin exagerar.
            </p>
            <Button variant="outline">Conoce la marca</Button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t py-16 px-4">
        <div className="container mx-auto grid md:grid-cols-4 gap-10 text-sm">
          <FooterCol title="Marca" items={["Sobre nosotros", "Colecciones", "Lookbook"]} />
          <FooterCol title="Tienda" items={["Todos los productos", "Nuevos", "Más vendidos"]} />
          <FooterCol title="Soporte" items={["Contacto", "Guía de tallas", "Devoluciones"]} />
          <FooterCol title="Redes" items={["Instagram", "TikTok", "Facebook"]} />
        </div>

        <div className="mt-12 text-center text-muted-foreground text-xs">
          © 2025 Esenciales Urbanos · Todos los derechos reservados
        </div>
      </footer>

      {/* ================= FLOATING WHATSAPP ================= */}
      <a
        href="https://wa.me/51968108836"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition z-50"
        aria-label="WhatsApp"
      >
        <MessageCircle />
      </a>

      {/* ================= AI CHAT ================= */}
      <Chatbot />

    </main>
  )
}

/* ================= COMPONENTS ================= */

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="text-center p-8 rounded-2xl border bg-background/60 backdrop-blur">
      <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-accent">{icon}</div>
      <h4 className="font-serif text-xl mb-2">{title}</h4>
      <p className="text-muted-foreground text-sm">{desc}</p>
    </div>
  )
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h5 className="font-medium mb-4">{title}</h5>
      <ul className="space-y-2 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="hover:text-foreground cursor-pointer transition">{item}</li>
        ))}
      </ul>
    </div>
  )
}
