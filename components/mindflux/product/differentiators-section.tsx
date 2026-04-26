"use client"

import Link from "next/link"
import { ArrowRight, X, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const notThis = [
  "An ATS that stores resumes you never open",
  "A keyword matcher that misses context",
  "A system that follows you into mistakes",
  "Another dashboard nobody checks",
]

const butThis = [
  "A decision engine that surfaces what matters",
  "AI that reads between the lines",
  "A partner that disagrees when it should",
  "A loop that gets sharper every cycle",
]

export function DifferentiatorsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Why We&apos;re Different</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6 text-balance">
            Not an ATS. Not just a screener. A decision partner.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            HireAI focuses on one thing: helping you make better hiring decisions, faster. Everything else is noise.
          </p>
        </div>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {/* Not This */}
          <div className="p-8 bg-muted/50 rounded-xl">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-6">
              What we&apos;re not
            </h3>
            <ul className="space-y-4">
              {notThis.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* But This */}
          <div className="p-8 bg-card border border-accent/30 rounded-xl">
            <h3 className="text-xs font-medium text-accent uppercase tracking-wider mb-6">
              What we are
            </h3>
            <ul className="space-y-4">
              {butThis.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 lg:p-12 bg-accent/5 border border-accent/20 rounded-2xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs font-medium text-accent uppercase tracking-wider mb-4">The Real Metric</p>
              <h3 className="font-display text-2xl lg:text-3xl font-semibold leading-[1.2] mb-4">
                Decision velocity, not application volume.
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Most tools measure how many resumes you process. We measure how quickly you make good decisions. That&apos;s the number that matters.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:justify-end gap-3">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start 14-day pilot
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Book demo call</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
