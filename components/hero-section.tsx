import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AI-Powered Note Taking
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight max-w-4xl text-balance">
            Transform your thoughts into
            <span className="text-primary"> organized knowledge</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl text-pretty">
            NoteFlow uses AI to help you capture, organize, and connect your ideas. Write smarter, think clearer, and
            never lose a thought again.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
              Start for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-secondary bg-transparent"
            >
              <Play className="mr-2 h-4 w-4" />
              Watch Demo
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-muted-foreground text-sm">
            <span>Trusted by teams at</span>
            <div className="flex items-center gap-4 sm:gap-6 opacity-60">
              <span className="font-semibold text-foreground">Stripe</span>
              <span className="font-semibold text-foreground">Linear</span>
              <span className="font-semibold text-foreground">Vercel</span>
              <span className="font-semibold text-foreground hidden sm:block">Notion</span>
            </div>
          </div>

          <div className="mt-16 w-full max-w-5xl">
            <div className="relative rounded-xl border border-border bg-card p-2 shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/40"></div>
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/60"></div>
                  <div className="w-3 h-3 rounded-full bg-primary/80"></div>
                </div>
                <span className="text-xs text-muted-foreground ml-4">NoteFlow Editor</span>
              </div>
              <div className="p-6 min-h-[300px] bg-secondary/30 rounded-b-lg">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                      AI
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-card flex items-center justify-center text-muted-foreground text-xs">
                      📝
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-full"></div>
                      <div className="h-4 bg-muted rounded w-2/3"></div>
                      <div className="h-4 bg-muted rounded w-4/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
