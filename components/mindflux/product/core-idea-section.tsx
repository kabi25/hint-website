"use client"

import { User, FileText, MessageSquare, AlertTriangle } from "lucide-react"

export function CoreIdeaSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Candidate Report Preview */}
          <div className="order-2 lg:order-1">
            <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden">
              {/* Header */}
              <div className="px-6 py-5 border-b border-border">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-accent font-bold text-lg">AA</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Ahmad Akif Farhan Bin Mohd Yuzi</h3>
                      <p className="text-sm text-muted-foreground">Electrical & Electronic Engineering · UiTM · Graduating 2025</p>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 bg-success/10 text-success text-sm font-medium rounded-full">Recommended</span>
                </div>
              </div>
              
              {/* Quick stats */}
              <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
                <div className="px-4 py-3 text-center">
                  <p className="text-lg font-semibold text-foreground">3.89</p>
                  <p className="text-xs text-muted-foreground">CGPA</p>
                </div>
                <div className="px-4 py-3 text-center">
                  <p className="text-lg font-semibold text-accent">90/100</p>
                  <p className="text-xs text-muted-foreground">Growth ceiling</p>
                </div>
                <div className="px-4 py-3 text-center">
                  <p className="text-lg font-semibold text-foreground">85/100</p>
                  <p className="text-xs text-muted-foreground">Domain fit</p>
                </div>
              </div>
              
              {/* Key experience */}
              <div className="p-5 border-b border-border">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Key Experience</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">MoHE Elite Intern — Intel Corporation</p>
                      <p className="text-sm text-muted-foreground">Design requirements checking in Primetime — Maxtran, Maxcap</p>
                      <div className="flex gap-2 mt-2">
                        <span className="px-2 py-0.5 bg-foreground/10 text-foreground text-xs rounded">MNC</span>
                        <span className="px-2 py-0.5 bg-foreground/10 text-foreground text-xs rounded">Semiconductor</span>
                        <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded">Core domain</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* AI insight */}
              <div className="p-5 bg-muted/30">
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1">Interview Prep</p>
                    <p className="text-sm text-muted-foreground">
                      Primary objective: assess whether they can transition from a designer mindset to a tester mindset — the most common failure point for EEE graduates in test engineering roles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right - Core Insight */}
          <div className="order-1 lg:order-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">The Core Insight</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-8 text-balance">
              Not just screening. Understanding.
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Beyond keywords</h3>
                  <p className="text-muted-foreground">
                    HireAI reads career trajectories, not just job titles. It understands what an Intel internship actually means for a test engineer role.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Interview preparation</h3>
                  <p className="text-muted-foreground">
                    Each candidate report includes tailored interview questions based on their actual profile — not generic ones.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Risk signals</h3>
                  <p className="text-muted-foreground">
                    Top candidates marked &quot;Act fast&quot; are likely to receive competing offers within 2 weeks. We flag this so you don&apos;t lose them.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
