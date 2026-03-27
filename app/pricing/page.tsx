import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Pay As You Go",
    description: "Perfect for occasional laundry needs",
    price: "From $2.50",
    unit: "per piece",
    features: [
      "No subscription required",
      "Standard 48-hour turnaround",
      "Free pickup on orders $30+",
      "Basic stain treatment",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Weekly Plan",
    description: "Ideal for busy professionals",
    price: "$49",
    unit: "per week",
    features: [
      "Up to 25 pieces per week",
      "Priority 24-hour turnaround",
      "Free pickup & delivery",
      "Premium stain treatment",
      "Priority phone support",
      "10% savings vs pay-as-you-go",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Family Plan",
    description: "Best value for families",
    price: "$89",
    unit: "per week",
    features: [
      "Up to 50 pieces per week",
      "Express 12-hour turnaround",
      "Free pickup & delivery",
      "Premium stain treatment",
      "Dedicated account manager",
      "20% savings vs pay-as-you-go",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

const itemPricing = [
  { item: "T-Shirt / Top", wash: "$2.50", dry: "N/A", iron: "$1.50" },
  { item: "Pants / Jeans", wash: "$3.00", dry: "$8.00", iron: "$2.00" },
  { item: "Dress Shirt", wash: "$3.50", dry: "$6.00", iron: "$2.50" },
  { item: "Dress / Gown", wash: "$5.00", dry: "$12.00", iron: "$4.00" },
  { item: "Suit (2-piece)", wash: "N/A", dry: "$18.00", iron: "$8.00" },
  { item: "Jacket / Coat", wash: "$6.00", dry: "$15.00", iron: "$5.00" },
  { item: "Bedding (per set)", wash: "$15.00", dry: "N/A", iron: "$10.00" },
]

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-background py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Simple, Transparent Pricing
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
                Choose the plan that fits your lifestyle. No hidden fees, no surprises.
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`relative overflow-hidden transition-shadow hover:shadow-lg ${
                    plan.popular ? "border-primary shadow-lg" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute right-4 top-4">
                      <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                    <div>
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      <span className="text-muted-foreground"> {plan.unit}</span>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 shrink-0 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      variant={plan.popular ? "default" : "outline"}
                      className="mt-auto"
                    >
                      <Link href="/auth?mode=signup">{plan.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-card py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Item Pricing
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
                Detailed pricing for individual items across all our services.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-xl border border-border">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Item</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Wash & Fold</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Dry Clean</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Iron Only</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {itemPricing.map((item, index) => (
                    <tr key={index} className="bg-background">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{item.item}</td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{item.wash}</td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{item.dry}</td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{item.iron}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
