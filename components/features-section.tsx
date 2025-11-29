import { Brain, Link2, Zap, Search, Shield, Smartphone } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Summaries",
    description:
      "Automatically generate concise summaries of your notes. Our AI understands context and extracts key insights.",
  },
  {
    icon: Link2,
    title: "Smart Connections",
    description:
      "Discover hidden relationships between your notes. NoteFlow intelligently links related ideas together.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Built for speed. Search through thousands of notes instantly and capture ideas the moment they strike.",
  },
  {
    icon: Search,
    title: "Semantic Search",
    description:
      "Find notes by meaning, not just keywords. Ask questions in natural language and get relevant results.",
  },
  {
    icon: Shield,
    title: "End-to-End Encryption",
    description: "Your thoughts are private. All notes are encrypted locally before syncing to our secure cloud.",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Sync",
    description: "Access your notes anywhere. Seamlessly sync across desktop, mobile, and web browsers.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Everything you need to think better
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Powerful features designed to enhance your productivity and unlock your creative potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
