"use client"

import { FileText, Settings, Upload, Cpu, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">How It Works</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6">
            From inbox to shortlist in minutes
          </h2>
          <p className="text-lg text-muted-foreground">
            A simple three-step process that transforms how you screen candidates.
          </p>
        </div>
        
        {/* New Screening Form Preview */}
        <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden mb-16">
          {/* Header */}
          <div className="px-6 py-4 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">New Screening Session</h3>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-xs font-medium">1</div>
                <div className="w-12 h-0.5 bg-accent" />
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs font-medium">2</div>
                <div className="w-12 h-0.5 bg-border" />
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs font-medium">3</div>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-border">
            {/* Form */}
            <div className="lg:col-span-3 p-6">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Step 1 — Job Configuration</p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Job title</label>
                  <div className="px-4 py-3 bg-muted/50 rounded-lg border border-border text-foreground">
                    Test Engineer Trainee
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Role category</label>
                    <div className="px-4 py-3 bg-muted/50 rounded-lg border border-border text-foreground">
                      Engineering
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Seniority level</label>
                    <div className="px-4 py-3 bg-muted/50 rounded-lg border border-border text-foreground">
                      Junior
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Key expectations & requirements</label>
                  <div className="px-4 py-3 bg-muted/50 rounded-lg border border-border text-muted-foreground text-sm leading-relaxed">
                    Looking for fresh graduates with semiconductor or electronics engineering background. Experience with EDA tools such as Synopsys or Cadence preferred. Knowledge of VLSI, ASIC, FPGA or embedded systems an advantage.
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button variant="outline">Cancel</Button>
                <Button>Continue to upload</Button>
              </div>
            </div>
            
            {/* Preview panel */}
            <div className="lg:col-span-2 p-6 bg-muted/30">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Session Preview</p>
              
              <div className="mb-6">
                <h4 className="font-semibold text-foreground">Test Engineer Trainee</h4>
                <p className="text-sm text-muted-foreground">Engineering · Junior</p>
              </div>
              
              <div className="mb-6">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Domain signals detected</p>
                <div className="flex flex-wrap gap-2">
                  {["Semiconductor", "EDA tools", "VLSI / ASIC", "Intel / Keysight", "FPGA", "Python"].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="p-3 bg-card border border-border rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">AI tip:</span> The more specific your expectations, the more precisely HireAI can match domain vocabulary.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Processing view */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Live Processing</p>
            <h3 className="font-display text-2xl md:text-3xl font-semibold leading-[1.2] mb-4">
              Watch your candidates get analyzed in real-time
            </h3>
            <p className="text-muted-foreground mb-6">
              Upload resumes in any format — PDF, DOC, even scans. HireAI processes each one in about 60 seconds, showing you progress as it works.
            </p>
            
            <div className="space-y-3">
              {[
                { icon: Upload, text: "Upload or forward emails with attachments" },
                { icon: Cpu, text: "AI parses, extracts, and scores each resume" },
                { icon: ListChecks, text: "Get a ranked shortlist with reasoning" },
              ].map((step) => (
                <div key={step.text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <step.icon className="w-4 h-4 text-accent" />
                  </div>
                  <p className="text-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Progress UI preview */}
          <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-foreground">Test Engineer Trainee — Analysis in Progress</h4>
                <p className="text-sm text-muted-foreground">Engineering · Junior · Started 4 minutes ago</p>
              </div>
              <span className="px-2.5 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Processing
              </span>
            </div>
            
            <div className="p-5">
              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Overall progress</span>
                  <span className="text-sm text-muted-foreground">12 of 40 resumes</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full transition-all" style={{ width: '30%' }} />
                </div>
              </div>
              
              {/* Processing items */}
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Processing now</p>
              <div className="space-y-2 mb-4">
                {[
                  { name: "IZZSABRINAFAUZI_RESUME.pdf", status: "Analyzing", progress: "3/4" },
                  { name: "Muhammad_Hazim_Resume.pdf", status: "Extracting text", progress: "2/4" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground truncate max-w-[200px]">{item.name}</span>
                    </div>
                    <span className="text-xs text-accent">{item.status} · {item.progress}</span>
                  </div>
                ))}
              </div>
              
              {/* Completed preview */}
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Completed</p>
              <div className="space-y-2">
                {[
                  { name: "AHMAD AKIF FARHAN.pdf", score: 81, status: "Strong fit" },
                  { name: "NURBAITUL_IZZAINI_RESUME.pdf", score: 79, status: "Strong fit" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-success" />
                      <span className="text-sm text-foreground truncate max-w-[200px]">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-success">{item.score}%</span>
                      <span className="text-xs text-success">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
