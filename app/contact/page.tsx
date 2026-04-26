import Link from "next/link"
import { Navigation } from "@/components/mindflux/navigation"
import { Footer } from "@/components/mindflux/footer"
import { ContactForm } from "@/components/mindflux/contact/contact-form"
import { Mail, Phone, MessageCircle, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Contact - HireAI | Start Your 14-Day Pilot",
  description: "Get in touch with HireAI. Start your 14-day pilot or book a concierge call with the founder.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Get Started
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] mb-6 text-balance">
              Two ways forward.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Pick whichever is less work for you. Reply to this form or message me directly — that&apos;s the procurement process.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="p-8 bg-card border border-border rounded-xl">
                <ContactForm />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Option A - Recommended */}
              <div className="p-6 bg-accent/5 border border-accent/20 rounded-xl">
                <span className="text-xs font-medium text-accent uppercase tracking-wider">Option A · Recommended</span>
                <h3 className="text-xl font-semibold mt-2 mb-3">30-minute concierge call</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  I personally configure your criteria, walk you through real candidates, and you&apos;re processing your inbox by the end of it.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4" />
                  Live by end of call · Founder in the room
                </div>
                <Button className="w-full" size="lg">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book concierge call
                </Button>
              </div>
              
              {/* Option B */}
              <div className="p-6 bg-muted/50 rounded-xl">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Option B</span>
                <h3 className="text-xl font-semibold mt-2 mb-3">14-day pilot</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  No commitment. No credit card. Forward your candidate emails, see it run on your data, decide afterwards.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  14 days · No card · Reversible
                </div>
                <Button variant="outline" className="w-full" size="lg">
                  Start free pilot
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Direct Contact */}
              <div className="p-6 bg-card border border-border rounded-xl">
                <h3 className="font-semibold mb-4">Or reach out directly</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">WhatsApp / Call</p>
                      <p className="text-sm text-muted-foreground">+60 11-3304 6715</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">kabilan@hireai.my</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Kabilan</span> — Founder, HireAI
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  Based in Kuala Lumpur, Malaysia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {[
              { label: "Hosted in Malaysia", desc: "Your data stays local" },
              { label: "PDPA-compliant", desc: "Built for Malaysian privacy law" },
              { label: "One-click export", desc: "Your data, any time" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success" />
                <p className="font-medium text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
