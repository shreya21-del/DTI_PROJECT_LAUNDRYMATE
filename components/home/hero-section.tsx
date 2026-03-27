import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Shield, Award, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F0FDFA] via-white to-[#F0FDFA] py-20 sm:py-28 lg:py-32">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#0F766E]/10 blur-3xl" />
        <div className="absolute -right-20 top-40 h-96 w-96 rounded-full bg-[#14B8A6]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#0F766E]/5 blur-3xl" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0F766E08_1px,transparent_1px),linear-gradient(to_bottom,#0F766E08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute left-10 top-32 hidden h-3 w-3 rounded-full bg-[#14B8A6]/40 lg:block" />
      <div className="absolute right-20 top-48 hidden h-2 w-2 rounded-full bg-[#0F766E]/50 lg:block" />
      <div className="absolute bottom-40 left-1/4 hidden h-4 w-4 rounded-full bg-[#14B8A6]/30 lg:block" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0F766E]/20 bg-white px-4 py-1.5 text-sm font-medium text-[#0F766E] shadow-sm">
              <Sparkles className="h-4 w-4 text-[#14B8A6]" />
              <span>Eco-friendly cleaning solutions</span>
              <span className="ml-1 rounded-full bg-[#14B8A6]/10 px-2 py-0.5 text-xs font-semibold text-[#0F766E]">NEW</span>
            </div>
            
            <h1 className="text-balance text-4xl font-bold tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
              Your Laundry,{" "}
              <span className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] bg-clip-text text-transparent">Our Responsibility</span>
            </h1>
            
            <p className="mt-6 max-w-lg text-pretty text-lg text-[#6B7280]">
              Fast, reliable, and affordable laundry service at your doorstep. 
              We handle your clothes with care so you can focus on what matters most.
            </p>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-full bg-[#F0FDFA] px-3 py-1.5 text-sm text-[#0F766E]">
                <Shield className="h-4 w-4" />
                <span>100% Insured</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-[#F0FDFA] px-3 py-1.5 text-sm text-[#0F766E]">
                <Award className="h-4 w-4" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-[#F0FDFA] px-3 py-1.5 text-sm text-[#0F766E]">
                <Clock className="h-4 w-4" />
                <span>Express Available</span>
              </div>
            </div>
            
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button size="lg" asChild className="gap-2 bg-[#0F766E] hover:bg-[#0F766E]/90 shadow-lg shadow-[#0F766E]/25">
                <Link href="/dashboard/book">
                  Schedule Pickup
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-[#0F766E]/30 hover:bg-[#0F766E]/5">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
            
            <div className="mt-10 flex items-center gap-6 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-[#0F766E]/10 backdrop-blur-sm sm:gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#0F766E]">10K+</p>
                <p className="text-sm text-[#6B7280]">Happy Customers</p>
              </div>
              <div className="h-10 w-px bg-[#E5E7EB]" />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#0F766E]">24h</p>
                <p className="text-sm text-[#6B7280]">Turnaround</p>
              </div>
              <div className="h-10 w-px bg-[#E5E7EB]" />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#0F766E]">4.9</p>
                <p className="text-sm text-[#6B7280]">Rating</p>
              </div>
              <div className="hidden h-10 w-px bg-[#E5E7EB] sm:block" />
              <div className="hidden text-center sm:block">
                <p className="text-3xl font-bold text-[#0F766E]">50+</p>
                <p className="text-sm text-[#6B7280]">Areas Served</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            {/* Main card */}
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] p-1">
              <div className="h-full w-full rounded-[1.4rem] bg-gradient-to-br from-[#F0FDFA] to-white p-6">
                <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-6 shadow-xl ring-1 ring-[#0F766E]/10">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] shadow-lg">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-10 w-10 text-white"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-lg font-semibold text-[#1F2937]">Next Pickup</p>
                    <p className="text-sm text-[#6B7280]">Tomorrow, 9:00 AM</p>
                  </div>
                  <div className="mt-4 w-full space-y-3">
                    <div className="rounded-xl bg-[#F9FAFB] p-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">Items</span>
                        <span className="font-semibold text-[#1F2937]">12 pieces</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">Service</span>
                        <span className="font-semibold text-[#1F2937]">Wash & Fold</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">Estimated</span>
                        <span className="font-semibold text-[#0F766E]">$24.99</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-[#F0FDFA] p-3 text-sm text-[#0F766E]">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-[#14B8A6]" />
                      <span>Driver en route to pickup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating notification card */}
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-white p-4 shadow-xl ring-1 ring-[#0F766E]/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1F2937]">Order Delivered</p>
                  <p className="text-xs text-[#6B7280]">Just now</p>
                </div>
              </div>
            </div>

            {/* Floating rating card */}
            <div className="absolute -right-4 top-8 rounded-xl bg-white p-3 shadow-xl ring-1 ring-[#0F766E]/10">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#1F2937]">4.9</span>
              </div>
              <p className="mt-1 text-xs text-[#6B7280]">2,847 reviews</p>
            </div>
          </div>
        </div>

        {/* Brand logos section */}
        <div className="mt-20 rounded-2xl bg-white/60 p-8 ring-1 ring-[#0F766E]/5 backdrop-blur-sm">
          <p className="text-center text-sm font-medium text-[#6B7280]">TRUSTED BY LEADING COMPANIES</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {["TechCorp", "StartupXYZ", "InnovateCo", "GlobalTech", "FutureLabs"].map((company) => (
              <div key={company} className="text-xl font-bold text-[#9CA3AF]">{company}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
