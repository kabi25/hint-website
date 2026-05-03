"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from 'framer-motion'
import { imageEntrance } from '@/lib/animations'
import { WordByWord } from '@/components/WordByWord'

export function ProductHero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Product Overview</p>
          <h1
            style={{ display: 'flex', flexWrap: 'wrap', rowGap: '0.1em' }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] mb-6 text-balance"
          >
            <WordByWord text="A two-minute demo, on your role." startIndex={0} />
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            HINT is a decision engine for hiring. Not an ATS. Not a resume parser. A system that helps you make faster, clearer decisions about who to interview.
          </p>
          <div className="flex flex-wrap gap-3">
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

        {/* Product UI Screenshot */}
        <motion.div variants={imageEntrance} initial="hidden" animate="visible">
          <div className="bg-card border border-border rounded-xl shadow-xl overflow-hidden">
            {/* Browser chrome */}
            <div className="px-4 py-3 bg-muted/50 border-b border-border flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-border" />
                <div className="w-3 h-3 rounded-full bg-border" />
                <div className="w-3 h-3 rounded-full bg-border" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-muted-foreground font-mono">hint.my/sessions/test-engineer-trainee</span>
              </div>
            </div>

            {/* Results view */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Test Engineer Trainee</h2>
                  <p className="text-sm text-muted-foreground">Engineering · Junior · 40 candidates · 22 Mar 2026</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm">Export CSV</Button>
                  <Button size="sm">Share results</Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { value: "8", label: "Recommended for interview", color: "text-success" },
                  { value: "12", label: "Worth considering", color: "text-foreground" },
                  { value: "11", label: "High growth ceiling", color: "text-accent" },
                  { value: "67/100", label: "Avg domain fit", color: "text-muted-foreground" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-muted/50 rounded-lg p-4">
                    <p className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* AI Recommendation */}
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">AI Recommendation</p>
                    <p className="text-sm text-foreground leading-relaxed">
                      A strong pool for a Junior Test Engineer. Three candidates — Ahmad Akif, Nurbaitul and Nishant — bring direct semiconductor exposure via Intel and Keysight. Adib Irfan is the standout high-ceiling investment.
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs text-muted-foreground">Confidence</p>
                    <p className="text-lg font-semibold text-success">82%</p>
                  </div>
                </div>
              </div>

              {/* Top candidates preview */}
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Top Candidates</p>
                <div className="space-y-2">
                  {[
                    { rank: 1, name: "Ahmad Akif Farhan", detail: "Intel internship · CMOS FYP · 3.89 CGPA", tags: ["High domain", "High ceiling"], action: "Act fast — high offer risk" },
                    { rank: 2, name: "Nurbaitul Izzaini", detail: "Intel validation · strongest overall", tags: ["High domain", "Ready now"], action: "Monitor — moderate competition" },
                    { rank: 3, name: "Nishant Kumaran", detail: "Keysight ATE · only direct tester", tags: ["High domain", "Ready now"], action: "Likely available" },
                  ].map((candidate) => (
                    <div key={candidate.rank} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                          <span className="text-accent font-semibold text-sm">{candidate.rank}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{candidate.name}</p>
                          <p className="text-sm text-muted-foreground">{candidate.detail}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                          {candidate.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">{tag}</span>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{candidate.action}</span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
