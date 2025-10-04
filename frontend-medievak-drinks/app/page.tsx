import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Flame, Skull, Crown, Zap, Star, ShoppingCart } from "lucide-react"

export default function MedievalDrinksPage() {
  const featuredOffers = [
    {
      id: 1,
      name: "Elixir del Dragón Carmesí",
      originalPrice: 89.99,
      salePrice: 59.99,
      discount: 33,
      description:
        "Whisky añejado en barricas quemadas por fuego de dragón. Notas de humo, especias ardientes y miel salvaje.",
      image: "/medieval-whisky-bottle-with-dragon-flames.jpg",
      rarity: "Legendario",
      stock: 12,
    },
    {
      id: 2,
      name: "Sangre de Fénix",
      originalPrice: 124.99,
      salePrice: 89.99,
      discount: 28,
      description: "Ron especiado con esencias místicas. Renace en tu paladar como el ave inmortal.",
      image: "/mystical-rum-bottle-with-phoenix-fire.jpg",
      rarity: "Épico",
      stock: 8,
    },
    {
      id: 3,
      name: "Lágrimas de Hada Oscura",
      originalPrice: 67.99,
      salePrice: 44.99,
      discount: 34,
      description: "Ginebra artesanal infusionada con hierbas de bosques encantados y pétalos de flores nocturnas.",
      image: "/dark-fairy-gin-bottle-with-magical-sparkles.jpg",
      rarity: "Raro",
      stock: 15,
    },
    {
      id: 4,
      name: "Vino de la Perdición",
      originalPrice: 156.99,
      salePrice: 99.99,
      discount: 36,
      description: "Vino tinto de uvas cultivadas en tierras volcánicas. Cada sorbo despierta el fuego interior.",
      image: "/apocalyptic-wine-bottle-with-lava-background.jpg",
      rarity: "Legendario",
      stock: 6,
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Legendario":
        return "bg-primary text-primary-foreground glow"
      case "Épico":
        return "bg-accent text-accent-foreground"
      case "Raro":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background relative">
      <div className="volcanic-background"></div>

      {/* Lava cayendo */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
        <div className="lava-drop"></div>
      </div>

      {/* Rayos volcánicos */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="lightning"></div>
        <div className="lightning"></div>
        <div className="lightning"></div>
      </div>

      {/* Header with medieval navigation */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50 volcano-glow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Skull className="h-8 w-8 text-primary flicker" />
                <Flame className="h-4 w-4 text-accent absolute -top-1 -right-1" />
              </div>
              <h1 className="text-2xl font-bold text-balance">{"Taberna del Apocalipsis"}</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#ofertas" className="text-foreground hover:text-primary transition-colors">
                Ofertas Infernales
              </a>
              <a href="#catalogo" className="text-foreground hover:text-primary transition-colors">
                Catálogo Místico
              </a>
              <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </a>
            </nav>
            <Button className="glow">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Carrito
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden z-10">
        <div className="absolute inset-0 lava-gradient opacity-30"></div>
        <div className="absolute inset-0 bg-[url('/medieval-apocalyptic-landscape-with-lava-and-drago.jpg')] bg-cover bg-center opacity-20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Crown className="h-16 w-16 text-primary glow" />
              <Flame className="h-8 w-8 text-accent absolute -top-2 -right-2 flicker" />
            </div>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            {"Ofertas del"}
            <span className="text-primary block flicker">Fin de los Tiempos</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            {
              "Descubre elixires legendarios forjados en las llamas del apocalipsis. Bebidas que despiertan el poder ancestral y abrazan tu alma con fuego eterno."
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="glow text-lg px-8">
              <Zap className="h-5 w-5 mr-2" />
              Ver Ofertas Infernales
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              <Star className="h-5 w-5 mr-2" />
              Catálogo Completo
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Offers */}
      <section id="ofertas" className="py-16 bg-card/20 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 text-balance">{"Ofertas Legendarias"}</h3>
            <p className="text-xl text-muted-foreground text-pretty">
              {"Elixires únicos con descuentos que solo aparecen en tiempos de caos"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredOffers.map((offer) => (
              <Card
                key={offer.id}
                className="group hover:scale-105 transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-3">
                  <div className="relative mb-4">
                    <img
                      src={offer.image || "/placeholder.svg"}
                      alt={offer.name}
                      className="w-full h-48 object-cover rounded-md"
                    />
                    <Badge className={`absolute top-2 right-2 ${getRarityColor(offer.rarity)}`}>{offer.rarity}</Badge>
                    <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
                      -{offer.discount}%
                    </Badge>
                  </div>
                  <CardTitle className="text-lg text-balance group-hover:text-primary transition-colors">
                    {offer.name}
                  </CardTitle>
                  <CardDescription className="text-pretty">{offer.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">${offer.salePrice}</span>
                      <span className="text-sm text-muted-foreground line-through">${offer.originalPrice}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {offer.stock} restantes
                    </Badge>
                  </div>
                  <Button className="w-full group-hover:glow transition-all">
                    <Flame className="h-4 w-4 mr-2" />
                    Añadir al Carrito
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 relative overflow-hidden z-10">
        <div className="absolute inset-0 lava-gradient opacity-20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-4xl font-bold mb-6 text-balance">{"¿Listo para el Apocalipsis?"}</h3>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              {
                "Únete a nuestra hermandad de bebedores legendarios. Recibe ofertas exclusivas y descubre nuevos elixires antes que nadie."
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu correo del inframundo..."
                className="flex-1 px-4 py-3 rounded-md bg-input border border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button className="glow px-6">
                <Crown className="h-4 w-4 mr-2" />
                Unirse
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/80 backdrop-blur-sm border-t border-border py-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Skull className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Taberna del Apocalipsis</span>
              </div>
              <p className="text-muted-foreground text-pretty">
                {"Forjando leyendas líquidas desde el amanecer de los tiempos oscuros."}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorías</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Whisky Dragón
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Ron Fénix
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Ginebra Hada
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Vino Apocalíptico
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Información</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Sobre Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Envíos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Devoluciones
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Términos
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>📧 info@tabernaapo.com</li>
                <li>📱 +1 (666) 123-4567</li>
                <li>🏰 Reino de las Sombras</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Taberna del Apocalipsis. Todos los derechos reservados en este reino y los venideros.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
