"use client"

import { Mail, Clock, AlertCircle } from "lucide-react"
import { motion } from 'framer-motion'
import { blurSlideUp, staggerContainer, imageEntrance } from '@/lib/animations'

export function ProblemSection() {
  return (
    <motion.section
      className="py-20 lg:py-28 bg-foreground text-background"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left - Email inbox mockup */}
          <div className="order-2 lg:order-1">
            <motion.div variants={imageEntrance} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <div className="bg-card text-card-foreground rounded-xl border border-border/20 shadow-2xl overflow-hidden">
                {/* Email header */}
                <div className="px-4 py-3 border-b border-border/50 bg-muted/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Inbox</span>
                  </div>
                  <span className="text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full font-medium">247 unread</span>
                </div>

                {/* Email list */}
                <div className="divide-y divide-border/50">
                  {[
                    { from: "JobStreet", subject: "Application for Senior Accountant — Aisyah...", time: "11:42 PM" },
                    { from: "Maukerja", subject: "Application for Senior Accountant — Wei Han...", time: "11:31 PM" },
                    { from: "JobStreet", subject: "Application for Senior Accountant — Priya Su...", time: "10:58 PM" },
                    { from: "JobStreet", subject: "Application for Senior Accountant — Muhd Fai...", time: "10:44 PM" },
                    { from: "Maukerja", subject: "Application for Senior Accountant — Sarah Li...", time: "10:21 PM" },
                    { from: "JobStreet", subject: "Application for Senior Accountant — Nor Aini...", time: "9:58 PM" },
                  ].map((email, i) => (
                    <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-muted/30 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium truncate">{email.from}</span>
                          <span className="text-xs text-muted-foreground shrink-0">{email.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{email.subject}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* WhatsApp notification mockup */}
                <div className="m-4 p-3 bg-success/10 border border-success/20 rounded-lg">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                      <span className="text-xs font-medium text-success">B</span>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">Boss</p>
                      <p className="text-sm text-muted-foreground">boss need shortlist by tmrw 9am</p>
                      <p className="text-xs text-muted-foreground mt-1">10:54 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Problem statement */}
          <div className="order-1 lg:order-2">
            <p className="text-xs font-medium text-background/50 uppercase tracking-wider mb-4">The Reality</p>
            <motion.h2 variants={blurSlideUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6">
              Friday night,<br />
              200 resumes,<br />
              one inbox.
            </motion.h2>
            <motion.p variants={blurSlideUp} className="text-lg text-background/70 leading-relaxed mb-8">
              This is how Malaysian SMEs actually hire today.
            </motion.p>

            <div className="space-y-4">
              {[
                { icon: Mail, text: "JobStreet auto-applies flood your inbox by 8pm Monday" },
                { icon: Clock, text: "You're screening on WhatsApp at 11pm, on a phone" },
                { icon: AlertCircle, text: "Color-coded Excel — you'll lose track of it by Friday" },
              ].map((item, i) => (
                <motion.div key={i} variants={blurSlideUp} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-background/10 flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4 text-background/70" />
                  </div>
                  <p className="text-background/80">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
