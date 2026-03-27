import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Busy Professional",
    content:
      "LaundryMate has been a lifesaver! The pickup and delivery is always on time, and my clothes come back perfectly clean and folded. Worth every penny.",
    rating: 5,
    avatar: "SJ",
    highlight: "Always on time",
  },
  {
    name: "Michael Chen",
    role: "Working Parent",
    content:
      "With two kids and a full-time job, I never had time for laundry. LaundryMate gives me back my weekends. The quality is exceptional!",
    rating: 5,
    avatar: "MC",
    highlight: "Saves weekends",
  },
  {
    name: "Emily Davis",
    role: "Graduate Student",
    content:
      "Affordable, reliable, and eco-friendly - everything I was looking for. The app makes scheduling super easy. Highly recommend!",
    rating: 5,
    avatar: "ED",
    highlight: "Super easy",
  },
  {
    name: "James Wilson",
    role: "Remote Worker",
    content:
      "The subscription plan is incredible value. Fresh clothes every week without even thinking about it. Game changer for my productivity.",
    rating: 5,
    avatar: "JW",
    highlight: "Great value",
  },
  {
    name: "Lisa Park",
    role: "Small Business Owner",
    content:
      "We use LaundryMate for our spa uniforms. Consistent quality, always professional. Our staff loves the fresh linens every day.",
    rating: 5,
    avatar: "LP",
    highlight: "Consistent quality",
  },
  {
    name: "David Brown",
    role: "Fitness Instructor",
    content:
      "Multiple gym sessions mean lots of laundry. LaundryMate handles everything - even removes the toughest odors. 5 stars all the way!",
    rating: 5,
    avatar: "DB",
    highlight: "Handles everything",
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[#F9FAFB] py-20 sm:py-28">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-[#0F766E]/5 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-[#14B8A6]/5 blur-3xl" />
        {/* Quote pattern */}
        <div className="absolute left-10 top-20 text-[#0F766E]/5">
          <Quote className="h-32 w-32" />
        </div>
        <div className="absolute bottom-20 right-10 rotate-180 text-[#0F766E]/5">
          <Quote className="h-32 w-32" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0F766E]/10 px-4 py-1.5 text-sm font-medium text-[#0F766E]">
            Customer Stories
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl">
            Loved by Thousands
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-[#6B7280]">
            {"Don't just take our word for it. Here's what our customers have to say."}
          </p>
          
          {/* Rating summary */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-sm ring-1 ring-[#0F766E]/10">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-semibold text-[#1F2937]">4.9 out of 5</span>
            <span className="text-[#6B7280]">from 2,847 reviews</span>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all hover:border-[#0F766E]/30 hover:shadow-lg"
            >
              {/* Highlight badge */}
              <div className="absolute right-4 top-4">
                <span className="rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-medium text-[#0F766E]">
                  {testimonial.highlight}
                </span>
              </div>

              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              
              <p className="mt-4 text-[#6B7280]">&quot;{testimonial.content}&quot;</p>
              
              <div className="mt-6 flex items-center gap-3 border-t border-[#E5E7EB] pt-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-sm font-semibold text-white shadow-md">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium text-[#1F2937]">{testimonial.name}</p>
                  <p className="text-sm text-[#6B7280]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {["SJ", "MC", "ED", "JW", "LP"].map((initials, i) => (
                <div
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-xs font-semibold text-white"
                >
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-[#6B7280]">
              <span className="font-semibold text-[#1F2937]">10,000+</span> happy customers
            </span>
          </div>
          <div className="h-6 w-px bg-[#E5E7EB]" />
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span><span className="font-semibold text-[#1F2937]">99.9%</span> satisfaction rate</span>
          </div>
          <div className="h-6 w-px bg-[#E5E7EB]" />
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <svg className="h-5 w-5 text-[#0F766E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span><span className="font-semibold text-[#1F2937]">100%</span> insured</span>
          </div>
        </div>
      </div>
    </section>
  )
}
