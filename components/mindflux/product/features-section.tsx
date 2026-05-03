"use client"

import { FileText, Layers3, MousePointerClick, RefreshCcw, TrendingUp, MessageSquareText } from "lucide-react"
import { motion } from 'framer-motion'
import { blurSlideUp, staggerContainer } from '@/lib/animations'

const features = [
  {
    icon: FileText,
    title: "Automated Resume Screening",
    description: "Resumes are processed automatically via email or upload. No manual formatting, no lost attachments.",
  },
  {
    icon: Layers3,
    title: "Tiered Shortlists with Reasoning",
    description: "Every candidate is tiered with a clear explanation. Not a score — a paragraph that tells you why.",
  },
  {
    icon: MousePointerClick,
    title: "One-Click Decisions",
    description: "Hiring managers receive a simple link. One tap to decide. No login, no training, no friction.",
  },
  {
    icon: RefreshCcw,
    title: "Real-Time Feedback Loop",
    description: "Decisions flow back instantly. No chasing, no reminders. The system knows what you chose.",
  },
  {
    icon: TrendingUp,
    title: "Learning Over Time",
    description: "Each hire teaches the system. Over cycles, it learns the difference between what the market says and what you actually do.",
  },
  {
    icon: MessageSquareText,
    title: "Clear Communication",
    description: "When the AI disagrees with your pattern, it tells you clearly. No hidden overrides, no silent changes.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium text-background/50 uppercase tracking-wider mb-4">Key Features</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15]">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </div>

        {/* Feature Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={blurSlideUp}
              className="p-6 bg-background/5 border border-background/10 rounded-xl hover:bg-background/10 transition-colors group"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-5 group-hover:bg-accent/30 transition-colors">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-background">{feature.title}</h3>
              <p className="text-background/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
