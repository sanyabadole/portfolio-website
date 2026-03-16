"use client";

import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { SITE, CONTACT_FORM_ID } from "@/lib/constants";
import toast from "react-hot-toast";

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const headingRef = useFadeIn<HTMLHeadingElement>(0.2);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${CONTACT_FORM_ID}`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        toast.success("Message sent! I'll get back to you soon.");
        form.reset();
      } else {
        const data = await res.json();
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Failed to send. Check your connection or use email directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const socialLinks = [
    { href: `https://github.com/${SITE.githubUsername}`, icon: Github, label: "GitHub" },
    { href: SITE.linkedInUrl, icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${SITE.email}`, icon: Mail, label: "Email" },
  ].filter((c) => c.href && !c.href.startsWith("["));

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-32 px-4">
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, rgba(232,166,120,0.4) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div className="relative mx-auto max-w-2xl">
        <h2 ref={headingRef} className="font-display text-[clamp(3rem,6vw,5rem)] font-light italic text-offwhite">
          Let&apos;s work together
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 font-sans text-base font-light leading-relaxed text-offwhite/75"
        >
          Open to full-time roles and research collaborations starting May 2026!
          <br />
          
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="contact-form mt-16"
        >
          <div className="contact-form-grid mb-8 grid gap-8 sm:grid-cols-2">
            <div className="field-group">
              <label htmlFor="name">Name *</label>
              <input id="name" name="name" required type="text" placeholder="Your name" />
            </div>
            <div className="field-group">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" required type="email" placeholder="you@example.com" />
            </div>
          </div>
          <div className="field-group mb-8">
            <label htmlFor="subject">Subject *</label>
            <input id="subject" name="subject" required type="text" placeholder="Subject" />
          </div>
          <div className="field-group mb-8">
            <label htmlFor="message">Message *</label>
            <textarea id="message" name="message" required placeholder="Your message..." rows={4} />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex h-14 w-full items-center justify-center font-sans text-sm font-medium uppercase tracking-[0.1em] text-white transition-transform hover:scale-[1.01] disabled:opacity-60"
            style={{
              background: "linear-gradient(135deg, #903249, #E8A678)",
              boxShadow: "0 4px 24px rgba(232,166,120,0.25)",
            }}
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center gap-12"
        >
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-offwhite/60 transition-colors hover:text-amber"
              aria-label={label}
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
