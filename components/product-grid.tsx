import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Polo Marrón Vintage",
    price: 89,
    image: "/images/gemini-generated-image-l2aaxl2aaxl2aaxl-20-281-29.png",
    color: "Marrón",
  },
  {
    id: 2,
    name: "Polo Negro Clásico",
    price: 89,
    image: "/images/gemini-generated-image-ivmigcivmigcivmi.png",
    color: "Negro",
  },
  {
    id: 3,
    name: "Polo Azul Turquesa",
    price: 89,
    image: "/images/gemini-generated-image-tzsb3stzsb3stzsb.png",
    color: "Turquesa",
  },
  {
    id: 4,
    name: "Polo Lavanda",
    price: 89,
    image: "/images/gemini-generated-image-tcwx5ctcwx5ctcwx.png",
    color: "Lavanda",
  },
  {
    id: 5,
    name: "Polo Terracota",
    price: 89,
    image: "/images/gemini-generated-image-21lqhj21lqhj21lq.png",
    color: "Terracota",
  },
  {
    id: 6,
    name: "Polo Salmón",
    price: 89,
    image: "/images/gemini-generated-image-qqwilgqqwilgqqwi.png",
    color: "Salmón",
  },
  {
    id: 7,
    name: "Polo Rosa Polvoso",
    price: 89,
    image: "/images/gemini-generated-image-qqwilgqqwilgqqwi.png",
    color: "Rosa Polvoso",
  },
  {
    id: 8,
    name: "Polo Gris Carbón",
    price: 89,
    image: "/images/gemini-generated-image-s8ry37s8ry37s8ry.png",
    color: "Gris Carbón",
  },
]

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card
          key={product.id}
          className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300"
        >
          <CardContent className="p-0">
            <div className="relative aspect-square overflow-hidden bg-muted">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="font-medium mb-1">{product.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{product.color}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-serif">S/{product.price}</span>
                <Button size="sm" variant="outline">
                  Agregar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
