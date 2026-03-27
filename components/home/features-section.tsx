import { Truck, DollarSign, Clock, Leaf, Shield, Sparkles } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Doorstep Pickup & Delivery",
    description:
      "We come to you! Schedule a convenient pickup time and we'll collect and deliver your laundry right to your door.",
    stat: "Free pickup",
    statLabel: "on orders $30+",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description:
      "Transparent pricing with no hidden fees. Get professional laundry service without breaking the bank.",
    stat: "From $1.99",
    statLabel: "per pound",
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description:
      "Most orders are ready within 24-48 hours. Need it faster? We offer express service for urgent needs.",
    stat: "24 hours",
    statLabel: "standard delivery",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Cleaning",
    description:
      "We use environmentally responsible detergents and processes that are gentle on your clothes and the planet.",
    stat: "100%",
    statLabel: "biodegradable",
  },
  {
    icon: Shield,
    title: "Garment Protection",
    description:
      "Every item is inspected and handled with care. We're fully insured for your peace of mind.",
    stat: "$1000",
    statLabel: "coverage per item",
  },
  {
    icon: Sparkles,
    title: "Stain Removal Experts",
    description:
      "Our specialists tackle the toughest stains with professional-grade treatments and techniques.",
    stat: "95%",
    statLabel: "stain removal rate",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-[#F9FAFB] py-20 sm:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#0F766E]/5 blur-3xl" />
        <div className="absolute -left-40 bottom-20 h-80 w-80 rounded-full bg-[#14B8A6]/5 blur-3xl" />
        {/* Dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#0F766E10_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0F766E]/10 px-4 py-1.5 text-sm font-medium text-[#0F766E]">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl">
            Why Choose LaundryMate?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-[#6B7280]">
            We take the hassle out of laundry with professional service you can trust.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all hover:border-[#0F766E]/30 hover:shadow-lg hover:shadow-[#0F766E]/5"
            >
              {/* Subtle gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F766E]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white shadow-lg shadow-[#0F766E]/20">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-[#0F766E]">{feature.stat}</p>
                    <p className="text-xs text-[#6B7280]">{feature.statLabel}</p>
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#1F2937]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[#6B7280]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] p-8 shadow-xl">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "10,000+", label: "Happy Customers" },
              { value: "500,000+", label: "Loads Completed" },
              { value: "99.9%", label: "On-Time Delivery" },
              { value: "4.9/5", label: "Customer Rating" },
            ].map((stat, index) => (
              <div key={index} className="relative">
                {index > 0 && (
                  <div className="absolute -left-4 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-white/20 lg:block" />
                )}
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
