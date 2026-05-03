"use client"

import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from 'framer-motion'
import { imageEntrance } from '@/lib/animations'
import { WordByWord } from '@/components/WordByWord'

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Copy */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Now in pilot with Malaysian SMEs
            </motion.div>

            <h1
              style={{ display: 'flex', flexWrap: 'wrap', rowGap: '0.1em' }}
              className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-semibold leading-[1.15] mb-6 text-balance"
            >
              <WordByWord text="Hiring, at the speed of" startIndex={0} />
              <WordByWord text="email." italic startIndex={6} />
            </h1>

            <motion.p
              initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8"
            >
              AI that turns your inbox into a ranked shortlist. Forward your candidate emails, get a reasoned ranking — live same day, hosted in Malaysia.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start 14-day pilot
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/product">
                  <Play className="w-4 h-4 mr-2" />
                  See how it works
                </Link>
              </Button>
            </motion.div>

            <p className="text-sm text-muted-foreground mt-4">
              No credit card required. Founder-led concierge setup.
            </p>
          </div>

          {/* Right side - Product UI Mock */}
          <div className="relative">
            <motion.div variants={imageEntrance} initial="hidden" animate="visible" transition={{ delay: 0.4 }}>
              <div className="bg-card rounded-xl border border-border shadow-xl overflow-hidden">
                {/* Dashboard Header */}
                <div className="px-5 py-4 border-b border-border bg-muted/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-accent text-xs font-semibold">SR</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Good morning, Siti</p>
                        <p className="text-xs text-muted-foreground">3 active roles · 1 in progress</p>
                      </div>
                    </div>
                    <Button size="sm">New Screening</Button>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-4 divide-x divide-border border-b border-border">
                  {[
                    { label: "Candidates", value: "247", change: "+18%" },
                    { label: "Sessions", value: "12", change: "3 active" },
                    { label: "Time saved", value: "38h", change: "-6h" },
                    { label: "Shortlisted", value: "31", change: "+4" },
                  ].map((stat) => (
                    <div key={stat.label} className="px-3 py-3 text-center">
                      <p className="text-lg font-semibold text-foreground">{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Sessions */}
                <div className="p-4">
                  <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-3">Recent Sessions</p>
                  <div className="space-y-2">
                    {[
                      { role: "Test Engineer Trainee", dept: "Engineering · Junior", count: 40, status: "Processing", isLive: true },
                      { role: "Finance Executive (FP&A)", dept: "Finance · Mid-Level", count: 28, status: "5 shortlisted", isLive: false },
                      { role: "HR Business Partner", dept: "HR · Senior", count: 19, status: "3 shortlisted", isLive: false },
                    ].map((session, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-foreground">{session.role}</p>
                          <p className="text-xs text-muted-foreground">{session.dept} · {session.count} resumes</p>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${session.isLive ? 'bg-accent/10 text-accent' : 'bg-success/10 text-success'}`}>
                          {session.isLive && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
                          {session.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Decorative gradient */}
            <div className="absolute -z-10 inset-0 bg-accent/5 blur-3xl rounded-full transform translate-x-8 translate-y-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
