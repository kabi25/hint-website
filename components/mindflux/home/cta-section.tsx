"use client"

import Link from "next/link"
import { ArrowRight, Phone, Shield, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from 'framer-motion'
import { blurSlideUp, staggerContainer } from '@/lib/animations'

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Trust section */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Shield,
              title: "Hosted in Malaysia",
              description: "Not on US servers. Your data stays where the law that protects it lives.",
            },
            {
              icon: Shield,
              title: "PDPA-compliant",
              description: "Full audit trail of every access. Built for Malaysian privacy law on day one.",
            },
            {
              icon: Download,
              title: "One-click export",
              description: "All your data, any time, as CSV. No retention games. No \"reach out to support.\"",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA cards */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Option A */}
          <motion.div
            variants={blurSlideUp}
            className="liquid-glass-strong bg-card border border-border rounded-xl p-8 hover:border-accent/50 hover:shadow-lg transition-all"
          >
            <span className="text-xs font-medium text-accent uppercase tracking-wider">Option A · Recommended</span>
            <h3 className="font-display text-2xl font-semibold leading-[1.2] mt-3 mb-4">
              A 30-minute concierge call this week.
            </h3>
            <p className="text-muted-foreground mb-6">
              I personally configure your criteria, walk you through real candidates, and you&apos;re processing your inbox by the end of it.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-success" />
              Live by end of call · Founder in the room
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Button size="lg" className="w-full" asChild>
                <Link href="/contact">
                  <Phone className="w-4 h-4 mr-2" />
                  Book concierge call
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Option B */}
          <motion.div
            variants={blurSlideUp}
            className="liquid-glass-strong bg-card border border-border rounded-xl p-8 hover:border-accent/50 hover:shadow-lg transition-all"
          >
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Option B</span>
            <h3 className="font-display text-2xl font-semibold leading-[1.2] mt-3 mb-4">
              A 14-day pilot, on your real inbox.
            </h3>
            <p className="text-muted-foreground mb-6">
              No commitment. No credit card. Forward your candidate emails, see it run on your data, decide afterwards.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-success" />
              14 days · No card · Reversible
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Button variant="outline" size="lg" className="w-full" asChild>
                <Link href="/contact">
                  Start free pilot
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Contact info */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground">Kabilan — Founder, HINT</span>
            <br />
            WhatsApp / Call: +60 11-3304 6715 · Reply to this email or message me — that&apos;s the procurement process.
          </p>
        </div>
      </div>
    </section>
  )
}
