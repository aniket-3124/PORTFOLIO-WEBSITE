import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyewqvlj';

export const ProjectEnquiry: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Interior Visualization',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypeOptions = [
    'Interior Visualization',
    'Exterior Visualization',
    'Floor Plan to 3D',
    '3D Modeling',
    'Other',
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief description of your project.';
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          projectType: formData.projectType,
          message: formData.message.trim(),
          _subject: `Portfolio Enquiry: ${formData.projectType} — ${formData.name.trim()}`,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const apiMessage =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(' ') ||
          'Unable to submit your enquiry right now. Please try again or email aniketgupta3124@gmail.com directly.';
        setSubmitError(apiMessage);
        return;
      }

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'Interior Visualization',
        message: '',
      });
    } catch {
      setSubmitError(
        'Network error while sending your enquiry. Please check your connection or email aniketgupta3124@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone/20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Editorial Invitation */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-label text-terracotta-subtle font-medium tracking-wider block">
            08 // INITIATE COLLABORATION
          </span>
          <h2 className="text-display-l font-normal text-limestone tracking-tight">
            Have a project in mind?
          </h2>
          <p className="text-body-lg text-limestone-200 font-normal leading-relaxed">
            Let's bring your space to life.
          </p>
          <div className="pt-6 border-t border-limestone/20 space-y-4">
            <p className="text-body-sm text-limestone-200 leading-relaxed">
              Whether you need AutoCAD blueprints translated into photorealistic 3D imagery, interior material schemes explored, or custom furniture modeled, I'm ready to collaborate.
            </p>
            <div className="pt-2 text-limestone font-sans text-sm space-y-1">
              <span className="text-label text-limestone-200 block mb-1">Direct Verified Channels</span>
              <a
                href="mailto:aniketgupta3124@gmail.com"
                className="font-medium hover:text-terracotta-subtle transition-colors duration-200 block"
              >
                aniketgupta3124@gmail.com
              </a>
              <a
                href="tel:+919123803970"
                className="font-medium hover:text-terracotta-subtle transition-colors duration-200 block"
              >
                +91 91238 03970
              </a>
              <a
                href="https://linkedin.com/in/aniket3124"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-terracotta-subtle transition-colors duration-200 block text-xs text-limestone-200 pt-1"
              >
                linkedin.com/in/aniket3124 ↗
              </a>
            </div>
            <div className="pt-3 border-t border-limestone/20 text-xs text-limestone-200">
              Estimated response: 6–8 hours (upon confirmation of project scope).
            </div>
          </div>
        </div>

        {/* Right Column: Apple Liquid Glass Form */}
        <div className="lg:col-span-7 liquid-glass p-6 sm:p-10 rounded-[26px]">
          {isSubmitted ? (
            <div
              role="status"
              aria-live="polite"
              className="py-12 flex flex-col items-center justify-center text-center space-y-4"
            >
              <CheckCircle2 size={44} className="text-terracotta-subtle" />
              <h3 className="font-display text-2xl font-bold text-limestone">
                Enquiry Dispatched
              </h3>
              <p className="text-body text-limestone-200 max-w-[420px]">
                Thank you for reaching out. I will review your project details and respond within 6–8 hours.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-4 px-6 py-2.5 liquid-glass-btn text-limestone text-xs font-sans uppercase tracking-wider rounded-full"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-label text-limestone font-medium mb-2"
                >
                  Your Name <span className="text-terracotta-subtle" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Maya Chen"
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={`w-full h-[56px] px-4 rounded-[14px] font-sans text-base liquid-glass-input ${
                    errors.name ? '!border-red-400' : ''
                  }`}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1 font-sans">
                    <AlertCircle size={13} /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-label text-limestone font-medium mb-2"
                >
                  Email Address <span className="text-terracotta-subtle" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. maya@studiochen.com"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`w-full h-[56px] px-4 rounded-[14px] font-sans text-base liquid-glass-input ${
                    errors.email ? '!border-red-400' : ''
                  }`}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1 font-sans">
                    <AlertCircle size={13} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Project Type Select Field */}
              <div>
                <label
                  htmlFor="projectType"
                  className="block text-label text-limestone font-medium mb-2"
                >
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full h-[56px] px-4 rounded-[14px] font-sans text-base liquid-glass-input cursor-pointer"
                >
                  {projectTypeOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-charcoal text-limestone">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-label text-limestone font-medium mb-2"
                >
                  Project Details & Scope <span className="text-terracotta-subtle" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your architectural space, required deliverables, approximate square footage, and desired timeframe..."
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`w-full min-h-[160px] p-4 rounded-[14px] font-sans text-base liquid-glass-input resize-y ${
                    errors.message ? '!border-red-400' : ''
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1 font-sans">
                    <AlertCircle size={13} /> {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-3.5 border border-red-400/70 bg-red-950/50 rounded-[14px] text-xs text-red-200 flex items-start gap-2 font-sans"
                >
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center h-[52px] px-8 rounded-full liquid-glass-accent text-limestone font-sans text-[14px] font-medium tracking-wide uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone disabled:opacity-70 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Transmitting...' : 'SEND PROJECT ENQUIRY'}</span>
                  <ArrowRight
                    size={16}
                    className="ml-2.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="mailto:aniketgupta3124@gmail.com?subject=Project%20Inquiry%20via%20Portfolio"
                  className="inline-flex items-center justify-center h-[52px] px-6 rounded-full liquid-glass-btn text-limestone font-sans text-xs uppercase tracking-wider text-center"
                >
                  Open in Email Client
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
