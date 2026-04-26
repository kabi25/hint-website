"use client"

import { useState } from "react"
import { Send, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    role: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", company: "", email: "", role: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-success" />
        </div>
        <h3 className="text-2xl font-semibold mb-3">Message sent</h3>
        <p className="text-muted-foreground mb-6">
          Thank you for reaching out. Kabilan will be in touch within 24 hours.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-accent font-medium hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">
            Name <span className="text-destructive">*</span>
          </label>
          <Input
            type="text"
            id="name"
            name="name"
            required
            value={formState.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium mb-1.5">
            Company <span className="text-destructive">*</span>
          </label>
          <Input
            type="text"
            id="company"
            name="company"
            required
            value={formState.company}
            onChange={handleChange}
            placeholder="Your company"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">
            Email <span className="text-destructive">*</span>
          </label>
          <Input
            type="email"
            id="email"
            name="email"
            required
            value={formState.email}
            onChange={handleChange}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label htmlFor="role" className="block text-sm font-medium mb-1.5">
            Your role
          </label>
          <select
            id="role"
            name="role"
            value={formState.role}
            onChange={handleChange}
            className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Select your role</option>
            <option value="hr-manager">HR Manager</option>
            <option value="recruiter">Recruiter</option>
            <option value="hiring-manager">Hiring Manager</option>
            <option value="founder-ceo">Founder / CEO</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1.5">
          What brings you here?
        </label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          value={formState.message}
          onChange={handleChange}
          placeholder="Tell us about your hiring challenges, or the role you're currently hiring for..."
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        size="lg"
        className="w-full"
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
            Sending...
          </>
        ) : (
          <>
            Send message
            <Send className="w-4 h-4 ml-2" />
          </>
        )}
      </Button>
      
      <p className="text-xs text-muted-foreground text-center">
        By submitting, you agree to our privacy policy. We&apos;ll never share your data.
      </p>
    </form>
  )
}
