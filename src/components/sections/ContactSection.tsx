'use client';

import { Send, Github, Linkedin, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import FormField from '@/components/ui/FormField';
import Button from '@/components/ui/Button';
import FadeInWhenVisible from '@/components/motion/FadeInWhenVisible';
import { useContactForm } from '@/hooks/useContactForm';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function ContactSection() {
  const { values, errors, isSubmitting, isSuccess, serverError, setFieldValue, validateField, submit } =
    useContactForm();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit();
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeading title="Contact" subtitle="Have a question or want to work together?" />

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Left: Info */}
        <FadeInWhenVisible>
          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Let&apos;s Build Something Together
            </h3>
            <p className="text-text-secondary mb-8">
              I&apos;m always open to discussing new projects, opportunities, or just having a chat
              about AI and technology. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center gap-3 text-text-secondary hover:text-accent-cyan transition-colors"
              >
                <Mail size={20} />
                <span>{SOCIAL_LINKS.email}</span>
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text-secondary hover:text-accent-cyan transition-colors"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text-secondary hover:text-accent-cyan transition-colors"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </FadeInWhenVisible>

        {/* Right: Form */}
        <FadeInWhenVisible delay={0.2}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <FormField
              label="Name"
              name="name"
              value={values.name}
              onChange={(v) => setFieldValue('name', v)}
              onBlur={() => validateField('name')}
              error={errors.name}
              placeholder="John Doe"
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={(v) => setFieldValue('email', v)}
              onBlur={() => validateField('email')}
              error={errors.email}
              placeholder="john@example.com"
            />
            <FormField
              label="Subject"
              name="subject"
              value={values.subject}
              onChange={(v) => setFieldValue('subject', v)}
              onBlur={() => validateField('subject')}
              error={errors.subject}
              placeholder="Project collaboration"
            />
            <FormField
              label="Message"
              name="message"
              type="textarea"
              value={values.message}
              onChange={(v) => setFieldValue('message', v)}
              onBlur={() => validateField('message')}
              error={errors.message}
              placeholder="Tell me about your project..."
            />

            {serverError && (
              <div className="flex items-center gap-2 text-sm text-accent-red">
                <AlertCircle size={16} />
                <span>{serverError}</span>
              </div>
            )}

            {isSuccess && (
              <div className="flex items-center gap-2 text-sm text-accent-green">
                <CheckCircle size={16} />
                <span>Message sent successfully! I&apos;ll get back to you soon.</span>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} className="w-full">
              <Send size={18} />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </FadeInWhenVisible>
      </div>
    </SectionWrapper>
  );
}
