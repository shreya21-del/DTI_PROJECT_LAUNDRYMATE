import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail, CheckCircle } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0F766E] to-[#14B8A6] py-20 sm:py-28">
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#14B8A6]/30 blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Floating shapes */}
      <div className="absolute left-10 top-20 h-4 w-4 rounded-full bg-white/20" />
      <div className="absolute right-20 top-32 h-3 w-3 rounded-full bg-white/15" />
      <div className="absolute bottom-32 left-1/4 h-2 w-2 rounded-full bg-white/20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white">
            Limited Time Offer
          </span>
          
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Simplify Your Laundry?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-white/80">
            Join thousands of happy customers who have made laundry day their easiest day. 
            Get 20% off your first order when you schedule today!
          </p>

          {/* Benefits list */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {["Free pickup & delivery", "24h turnaround", "Satisfaction guaranteed", "Cancel anytime"].map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-white/90">
                <CheckCircle className="h-5 w-5 text-[#14B8A6]" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="lg" variant="secondary" asChild className="gap-2 bg-white text-[#0F766E] hover:bg-white/90 shadow-xl">
              <Link href="/dashboard/book">
                Schedule Your First Pickup
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>

          {/* Contact info */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 rounded-2xl bg-white/10 px-8 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-white">
              <Phone className="h-5 w-5" />
              <span className="font-medium">1-800-LAUNDRY</span>
            </div>
            <div className="hidden h-6 w-px bg-white/30 sm:block" />
            <div className="flex items-center gap-2 text-white">
              <Mail className="h-5 w-5" />
              <span className="font-medium">hello@laundrymate.com</span>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
            <span>Trusted by 10,000+ customers</span>
            <span className="hidden sm:inline">•</span>
            <span>4.9/5 average rating</span>
            <span className="hidden sm:inline">•</span>
            <span>Serving 50+ cities</span>
          </div>
        </div>
      </div>
    </section>
  )
}
