import { Calendar, Shirt, Package, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const steps = [
  {
    icon: Calendar,
    number: "01",
    title: "Book Pickup",
    description:
      "Schedule a convenient time for us to collect your laundry. It takes less than 2 minutes.",
    details: ["Choose date & time", "Enter pickup address", "Select services"],
  },
  {
    icon: Shirt,
    number: "02",
    title: "We Clean",
    description:
      "Our experts clean your clothes using premium detergents and professional techniques.",
    details: ["Sorted by fabric type", "Eco-friendly products", "Quality inspection"],
  },
  {
    icon: Package,
    number: "03",
    title: "Delivered to You",
    description:
      "Receive your fresh, clean clothes right at your doorstep, folded and ready to wear.",
    details: ["Track your order", "Contactless delivery", "Satisfaction guaranteed"],
  },
]

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#0F766E]/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#14B8A6]/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0F766E]/10 px-4 py-1.5 text-sm font-medium text-[#0F766E]">
            Simple Process
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-[#6B7280]">
            Getting your laundry done has never been easier. Just three simple steps.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Connection line */}
          <div className="absolute left-0 right-0 top-[4.5rem] hidden h-0.5 bg-gradient-to-r from-transparent via-[#0F766E]/20 to-transparent lg:block" />
          
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  {/* Icon with number badge */}
                  <div className="relative">
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white shadow-xl shadow-[#0F766E]/25">
                      <step.icon className="h-10 w-10" />
                    </div>
                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0F766E] shadow-lg ring-2 ring-[#0F766E]/20">
                      {step.number}
                    </span>
                  </div>
                  
                  <h3 className="mt-6 text-xl font-semibold text-[#1F2937]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-[#6B7280]">
                    {step.description}
                  </p>

                  {/* Details list */}
                  <ul className="mt-4 space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center justify-center gap-2 text-sm text-[#6B7280]">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow between steps (desktop) */}
                {index < steps.length - 1 && (
                  <div className="absolute -right-6 top-12 hidden text-[#0F766E]/30 lg:block">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#F0FDFA] to-white p-8 ring-1 ring-[#0F766E]/10 sm:p-12">
          <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div>
              <h3 className="text-2xl font-bold text-[#1F2937]">Ready to get started?</h3>
              <p className="mt-2 max-w-xl text-[#6B7280]">
                Schedule your first pickup today and get 20% off your first order. No commitment required.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild className="gap-2 bg-[#0F766E] hover:bg-[#0F766E]/90 shadow-lg shadow-[#0F766E]/25">
                <Link href="/dashboard/book">
                  Schedule Pickup
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-[#0F766E]/30 hover:bg-[#0F766E]/5">
                <Link href="/pricing">See Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
