"use client"

import { ArrowRight, Mail, Cpu, ListChecks } from "lucide-react"
import { motion } from 'framer-motion'
import { blurSlideUp, staggerContainer } from '@/lib/animations'

export function SolutionSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.p variants={blurSlideUp} className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">The Solution</motion.p>
          <motion.h2 variants={blurSlideUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6">
            Forward your inbox.<br />
            Get a shortlist.
          </motion.h2>
          <motion.p variants={blurSlideUp} className="text-lg text-muted-foreground">
            Email in. Reasoned ranking out. Live same day, hosted in Malaysia.
          </motion.p>
        </motion.div>

        {/* 3-Step Flow */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Step 1 - Inbox */}
          <motion.div
            className="relative group"
            variants={blurSlideUp}
            whileHover={{ y: -7, scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <div className="liquid-glass bg-card border border-border rounded-xl p-6 h-full hover:border-accent/50 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Step 1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Forward emails</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Forward your candidate emails to your HINT inbox. PDF, DOC, scans — any format.
              </p>
              <div className="bg-muted/50 rounded-lg p-3">
                <code className="text-xs text-muted-foreground font-mono">hire@yourco.hint.my</code>
              </div>
            </div>
            <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-border z-10" />
          </motion.div>

          {/* Step 2 - Processing */}
          <motion.div
            className="relative group"
            variants={blurSlideUp}
            whileHover={{ y: -7, scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <div className="liquid-glass bg-card border border-border rounded-xl p-6 h-full hover:border-accent/50 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-accent" />
                </div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Step 2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI analyzes</h3>
              <p className="text-sm text-muted-foreground mb-4">
                HINT parses, tags, and reasons through each resume in ~60 seconds.
              </p>
              <div className="space-y-2">
                {["Parsing PDF...", "Extracting skills...", "Scoring fit..."].map((step, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs text-muted-foreground">{step}</span>
                  </div>
                ))}
              </div>
            </div>
            <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-border z-10" />
          </motion.div>

          {/* Step 3 - Shortlist */}
          <motion.div
            className="group"
            variants={blurSlideUp}
            whileHover={{ y: -7, scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <div className="liquid-glass bg-card border border-border rounded-xl p-6 h-full hover:border-accent/50 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <ListChecks className="w-5 h-5 text-success" />
                </div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Step 3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get shortlist</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Receive a ranked shortlist with reasoning. Every claim cites a resume line.
              </p>
              <div className="space-y-2">
                {[
                  { rank: 1, name: "Aisyah binti Rahman", tag: "UM · Maybank" },
                  { rank: 2, name: "Wei Han Tan", tag: "UKM · KPMG" },
                  { rank: 3, name: "Hafiz Othman", tag: "USM · Shell" },
                ].map((candidate) => (
                  <div key={candidate.rank} className="flex items-center gap-2 text-xs">
                    <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent font-medium">{candidate.rank}</span>
                    <span className="text-foreground font-medium">{candidate.name}</span>
                    <span className="text-muted-foreground">· {candidate.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success" />
            PDPA-compliant
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success" />
            Hosted in Malaysia
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success" />
            Export anytime
          </span>
        </div>
      </div>
    </section>
  )
}
