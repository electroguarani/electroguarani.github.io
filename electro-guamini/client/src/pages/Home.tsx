import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Clock, Star, Zap, Lightbulb, Home as HomeIcon } from "lucide-react";
import { useState } from "react";

/**
 * Página Principal - Electro Guaminí
 * 
 * Diseño: Minimalismo Industrial Moderno
 * - Paleta: Gris oscuro (#1A1A1A), blanco puro (#FFFFFF), naranja industrial (#FF6B35)
 * - Tipografía: Roboto Mono para titulares, Inter para cuerpo
 * - Animaciones: Fade-in + slide-up (300ms), hover effects suaves
 * - Layout: Asimétrico con espacios negativos generosos
 */

interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export default function Home() {
  const [selectedReview, setSelectedReview] = useState<number | null>(null);

  const reviews: Review[] = [
    {
      author: "Marcelo S.",
      rating: 5,
      comment: "La atención en el local es muy buena y siempre encuentro lo que necesito para trabajos eléctricos.",
      date: "Hace 2 meses"
    },
    {
      author: "Carlos M.",
      rating: 4,
      comment: "El negocio tiene buenos precios y una buena variedad de productos.",
      date: "Hace 1 mes"
    },
    {
      author: "Luis A.",
      rating: 5,
      comment: "Destacó la amabilidad del personal y la rapidez con la que ayudan a los clientes a encontrar los productos.",
      date: "Hace 3 semanas"
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-primary text-primary" : "text-muted-foreground"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
              <Zap className="text-primary-foreground" size={24} />
            </div>
            <h1 className="font-mono font-bold text-xl text-foreground">ELECTRO GUAMINÍ</h1>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#productos" className="text-sm font-medium hover:text-primary transition-colors">Productos</a>
            <a href="#ubicacion" className="text-sm font-medium hover:text-primary transition-colors">Ubicación</a>
            <a href="#resenas" className="text-sm font-medium hover:text-primary transition-colors">Reseñas</a>
            <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Contenido Hero */}
            <div className="animate-slide-up-fade space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-5xl md:text-6xl text-foreground leading-tight">
                  Artículos Eléctricos e Iluminación
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                  Más de 20 años sirviendo a Buenos Aires con productos de calidad, atención profesional y precios competitivos.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Contactar Ahora
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Ver Ubicación
                </Button>
              </div>

              {/* Estadísticas */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl font-bold text-primary">4.5★</div>
                  <p className="text-sm text-muted-foreground">Calificación Promedio</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">20+</div>
                  <p className="text-sm text-muted-foreground">Reseñas de Clientes</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">1000+</div>
                  <p className="text-sm text-muted-foreground">Productos en Stock</p>
                </div>
              </div>
            </div>

            {/* Imagen Hero */}
            <div className="relative h-96 md:h-full min-h-96 animate-fade-in">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417607512/4BNP59HJDCSdjTrknpFrBD/hero-electrical-components-SMGBywUARdwLXWx94NrSq7.webp"
                alt="Componentes Eléctricos"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-lg" />
            </div>
          </div>
        </div>

        {/* Patrón de Fondo */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-5 pointer-events-none">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417607512/4BNP59HJDCSdjTrknpFrBD/pattern-circuit-board-TrER9aioYikQA8riA7UEwj.webp"
            alt="Pattern"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Productos Section */}
      <section id="productos" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Lo que Ofrecemos</h2>
            <p className="text-lg text-muted-foreground">
              Una amplia variedad de productos eléctricos, iluminación y artículos para el hogar, seleccionados para garantizar calidad y durabilidad.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Iluminación LED",
                description: "Bombillas y luminarias LED de última generación, eficientes y duraderas."
              },
              {
                icon: Zap,
                title: "Componentes Eléctricos",
                description: "Cables, interruptores, enchufes y paneles eléctricos de marcas reconocidas."
              },
              {
                icon: HomeIcon,
                title: "Productos para el Hogar",
                description: "Accesorios y equipos eléctricos para mejorar tu vivienda."
              }
            ].map((product, idx) => (
              <Card
                key={idx}
                className="p-8 hover-lift border border-border bg-background group cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <product.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-3">{product.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ubicación Section */}
      <section id="ubicacion" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Información */}
            <div className="space-y-8 animate-slide-up-fade">
              <div>
                <h2 className="font-heading text-4xl md:text-5xl mb-4">Ubicación y Horarios</h2>
                <p className="text-lg text-muted-foreground">
                  Nos encontramos en el corazón de Buenos Aires, fácilmente accesible en transporte público.
                </p>
              </div>

              <div className="space-y-6">
                {/* Dirección */}
                <div className="flex gap-4 p-6 bg-secondary/50 rounded-lg border border-border card-accent">
                  <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Dirección</h3>
                    <p className="text-muted-foreground">Guaminí 4952, CABA</p>
                    <p className="text-sm text-muted-foreground mt-2">Ciudad Autónoma de Buenos Aires</p>
                  </div>
                </div>

                {/* Teléfono */}
                <div className="flex gap-4 p-6 bg-secondary/50 rounded-lg border border-border card-accent">
                  <Phone className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Teléfono</h3>
                    <a href="tel:+541234567890" className="text-primary hover:text-primary/80 transition-colors font-medium">
                      +54 (11) 1234-5678
                    </a>
                    <p className="text-sm text-muted-foreground mt-2">Disponible de lunes a viernes</p>
                  </div>
                </div>

                {/* Horarios */}
                <div className="flex gap-4 p-6 bg-secondary/50 rounded-lg border border-border card-accent">
                  <Clock className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Horarios de Atención</h3>
                    <div className="space-y-1 text-sm">
                      <p><span className="font-medium">Lunes a Viernes:</span> 9:00 - 18:00</p>
                      <p><span className="font-medium">Sábados:</span> 9:00 - 13:00</p>
                      <p><span className="font-medium">Domingos:</span> Cerrado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa */}
            <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden shadow-xl animate-fade-in">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417607512/4BNP59HJDCSdjTrknpFrBD/hero-workshop-tools-2r6DaTKTKfC2d48xFoyY5W.webp"
                alt="Ubicación"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-sm p-4 rounded-lg border border-border">
                <p className="text-sm font-medium text-foreground">Guaminí 4952, CABA</p>
                <p className="text-xs text-muted-foreground mt-1">Zona de fácil acceso en transporte público</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reseñas Section */}
      <section id="resenas" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Lo que Dicen Nuestros Clientes</h2>
            <p className="text-lg text-muted-foreground">
              Más de 20 reseñas de clientes satisfechos que confían en nosotros.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <Card
                key={idx}
                className="p-8 hover-lift border border-border bg-background cursor-pointer transition-all"
                onClick={() => setSelectedReview(selectedReview === idx ? null : idx)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{review.author}</h3>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                </div>

                <div className="mb-4">
                  {renderStars(review.rating)}
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  "{review.comment}"
                </p>

                {/* Indicador de Calificación */}
                <div className="mt-6 pt-6 border-t border-border flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">{review.rating}</span>
                  <span className="text-sm text-muted-foreground">/ 5 estrellas</span>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA para más reseñas */}
          <div className="mt-16 p-12 bg-background border-2 border-primary/20 rounded-lg text-center">
            <h3 className="font-semibold text-xl mb-4">¿Visitaste Electro Guaminí?</h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Comparte tu experiencia en Google Maps y ayuda a otros clientes a conocer nuestro servicio.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              Dejar una Reseña
            </Button>
          </div>
        </div>
      </section>

      {/* Contacto Section */}
      <section id="contacto" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl mb-4">¿Necesitas Ayuda?</h2>
              <p className="text-lg text-muted-foreground">
                Contáctanos y nuestro equipo te asesorará sobre los mejores productos para tus necesidades.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-16 text-base">
                Llamar Ahora
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 h-16 text-base">
                Enviar Mensaje
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <Zap className="text-primary-foreground" size={20} />
                </div>
                <span className="font-mono font-bold">ELECTRO GUAMINÍ</span>
              </div>
              <p className="text-sm text-background/70">
                Artículos eléctricos e iluminación desde 1995.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Navegación</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#productos" className="hover:text-primary transition-colors">Productos</a></li>
                <li><a href="#ubicacion" className="hover:text-primary transition-colors">Ubicación</a></li>
                <li><a href="#resenas" className="hover:text-primary transition-colors">Reseñas</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="tel:+541234567890" className="hover:text-primary transition-colors">+54 (11) 1234-5678</a></li>
                <li><a href="mailto:info@electroguamini.com" className="hover:text-primary transition-colors">info@electroguamini.com</a></li>
                <li>Guaminí 4952, CABA</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Horarios</h4>
              <ul className="space-y-2 text-sm">
                <li>Lun-Vie: 9:00 - 18:00</li>
                <li>Sáb: 9:00 - 13:00</li>
                <li>Dom: Cerrado</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
            <p>&copy; 2026 Electro Guaminí. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
