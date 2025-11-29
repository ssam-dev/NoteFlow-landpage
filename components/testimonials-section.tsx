import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "NoteFlow has completely transformed how I organize my research. The AI connections feature helped me discover patterns I never would have found on my own.",
    author: "Sarah Chen",
    role: "PhD Researcher",
    company: "Stanford University",
    avatar: "SC",
  },
  {
    quote:
      "As a product manager, I take hundreds of notes weekly. NoteFlow's semantic search saves me hours every week finding exactly what I need.",
    author: "Marcus Johnson",
    role: "Senior PM",
    company: "Stripe",
    avatar: "MJ",
  },
  {
    quote:
      "The best note-taking app I've ever used. It feels like having a personal assistant that actually understands my work.",
    author: "Emily Rodriguez",
    role: "Content Strategist",
    company: "Vercel",
    avatar: "ER",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">Loved by thinkers everywhere</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who trust NoteFlow for their most important ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="p-6 rounded-xl border border-border bg-card">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
