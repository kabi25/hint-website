"use client"

import { motion } from 'framer-motion'
import { blurSlideUp, staggerContainer, imageEntrance } from '@/lib/animations'

export function AboutSection() {
  return (
    <motion.section
      className="py-20 lg:py-28 bg-muted/50"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Local Intelligence</p>
            <motion.h2 variants={blurSlideUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6">
              It knows UM from UiTM.
            </motion.h2>
            <motion.p variants={blurSlideUp} className="text-lg text-muted-foreground leading-relaxed mb-8">
              Generic AI treats every university the same. We don&apos;t. HINT understands the Malaysian talent market — university tiers, employer types, MCO-era gaps, and language signals.
            </motion.p>

            <div className="space-y-4">
              {[
                "Tags universities — T1 (UM/UKM/USM/UTM), T2, private, overseas",
                "Tags employers — GLC, MNC, SME, startup, government",
                "Auto-flags 2020–2022 gaps as likely MCO-related",
                "Detects BM, English, Mandarin, Tamil from resume context",
              ].map((feature, i) => (
                <motion.div key={i} variants={blurSlideUp} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </span>
                  <p className="text-foreground">{feature}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Candidate card mockup */}
          <div>
            <motion.div variants={imageEntrance} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden">
                {/* Card header */}
                <div className="px-5 py-4 border-b border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-accent font-semibold">AR</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Aisyah binti Rahman</h3>
                        <p className="text-sm text-muted-foreground">Senior Accountant candidate</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-success/10 text-success text-xs font-medium rounded-full">Strong match</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="px-5 py-4 border-b border-border">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Auto-detected signals</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "UM Accounting", color: "bg-accent/10 text-accent" },
                      { label: "T1", color: "bg-accent/10 text-accent" },
                      { label: "3y PETRONAS", color: "bg-foreground/10 text-foreground" },
                      { label: "GLC", color: "bg-foreground/10 text-foreground" },
                      { label: "Gap Apr 2021–Jun 2022", color: "bg-warning/10 text-warning" },
                      { label: "likely MCO", color: "bg-warning/10 text-warning" },
                      { label: "BM", color: "bg-muted text-muted-foreground" },
                      { label: "English", color: "bg-muted text-muted-foreground" },
                      { label: "Mandarin", color: "bg-muted text-muted-foreground" },
                    ].map((tag) => (
                      <span key={tag.label} className={`px-2.5 py-1 rounded-full text-xs font-medium ${tag.color}`}>
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI note */}
                <div className="px-5 py-4 bg-muted/30">
                  <p className="text-sm text-foreground leading-relaxed">
                    <span className="font-medium">AI insight:</span> Strong match — T1 accounting grad with GLC FP&A experience matches your last 3 hires.
                  </p>
                </div>
              </div>
            </motion.div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Nothing on this card was tagged manually. The system did all of it.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
