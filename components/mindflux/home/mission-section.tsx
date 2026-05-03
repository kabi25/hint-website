"use client"

import { X, Check } from "lucide-react"
import { motion } from 'framer-motion'
import { blurSlideUp, staggerContainer } from '@/lib/animations'

const competitors = [
  {
    name: "JobStreet / Maukerja",
    description: "Bring more resumes",
    problem: "Job boards. They deliver the firehose, then leave you to drown.",
  },
  {
    name: "Workable / Ashby",
    description: "Built for Boston, priced in USD",
    problem: "US workflows, USD pricing, weeks to onboard.",
  },
  {
    name: "Manatal",
    description: "Per-seat math doesn't work",
    problem: "Closest fit. Generic AI. Doesn't know UM from UiTM.",
  },
  {
    name: "ChatGPT",
    description: "Forgets you between chats",
    problem: "Won't read your inbox. Won't remember last Tuesday.",
  },
]

export function MissionSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Why Nothing Else Works</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6">
            It&apos;s not a job-board problem.
          </h2>
          <p className="text-lg text-muted-foreground">
            More applications won&apos;t fix this. And imported tools won&apos;t either.
          </p>
        </div>

        {/* Comparison grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {competitors.map((comp) => (
            <div key={comp.name} className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                  <X className="w-4 h-4 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{comp.name}</h3>
                  <p className="text-sm text-muted-foreground">{comp.description}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground pl-11">{comp.problem}</p>
            </div>
          ))}
        </div>

        {/* HINT difference */}
        <motion.div
          variants={blurSlideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="bg-foreground text-background rounded-2xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center">
                  <span className="font-bold text-foreground">H</span>
                </div>
                <span className="font-semibold text-xl">HINT</span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl font-semibold leading-[1.2] mb-4">
                Tuned to your taste, not the market&apos;s.
              </h3>
              <p className="text-background/70 leading-relaxed">
                After thirty minutes with me and a few weeks of your decisions, it ranks the way you rank. Your config + your decisions = your ranker. Nobody else gets it.
              </p>
            </div>

            <motion.div variants={staggerContainer} className="space-y-4">
              {[
                { day: "Day 0", title: "Concierge setup", desc: "30-min call. Your roles, your criteria, your taste — captured." },
                { day: "Week 2", title: "Feedback loops", desc: "Hired / Not-Hired buttons after every decision adjust the ranker." },
                { day: "Month 3", title: "Your hiring DNA", desc: "The ranking matches your team's actual hiring pattern." },
              ].map((step) => (
                <motion.div key={step.day} variants={blurSlideUp} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-success" />
                  </div>
                  <div>
                    <p className="text-xs text-background/50 uppercase tracking-wider mb-1">{step.day}</p>
                    <p className="font-medium text-background">{step.title}</p>
                    <p className="text-sm text-background/70">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
