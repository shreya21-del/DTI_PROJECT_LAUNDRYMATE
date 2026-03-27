import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Shirt, Sparkles, Wind } from "lucide-react"
import Link from "next/link"

const services = [
  {
    id: "wash",
    icon: Shirt,
    title: "Wash & Fold",
    description: "Professional washing and neatly folded clothes ready to wear.",
    price: "$2.50",
    unit: "per piece",
    features: [
      "Professional-grade detergents",
      "Sorted by color and fabric",
      "Neatly folded and packaged",
      "48-hour turnaround",
      "Stain pre-treatment included",
    ],
  },
  {
    id: "dry",
    icon: Sparkles,
    title: "Dry Cleaning",
    description: "Expert dry cleaning for delicate fabrics and formal wear.",
    price: "$8.00",
    unit: "per piece",
    features: [
      "Gentle on delicate fabrics",
      "Suits, dresses, and formal wear",
      "Expert stain removal",
      "Pressed and hung",
      "72-hour turnaround",
    ],
  },
  {
    id: "iron",
    icon: Wind,
    title: "Ironing Service",
    description: "Crisp, professional ironing for a polished look.",
    price: "$1.50",
    unit: "per piece",
    features: [
      "Professional steam pressing",
      "Shirts, pants, and dresses",
      "Hung or folded per request",
      "24-hour turnaround",
      "Wrinkle-free guarantee",
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-background py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Our Services
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
                Professional laundry care tailored to your needs. Quality service at affordable prices.
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.id}
                  id={service.id}
                  className="relative overflow-hidden transition-shadow hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                    <div>
                      <span className="text-4xl font-bold text-foreground">{service.price}</span>
                      <span className="text-muted-foreground"> {service.unit}</span>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 shrink-0 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-auto">
                      <Link href="/dashboard/book">Book Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
