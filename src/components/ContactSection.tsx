import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Instagram,
  Mail,
  MapPin,
  ArrowUpRight,
  PhoneCall,
} from 'lucide-react';
import { SERVICES, PORTFOLIO_CATEGORIES, STUDIO_INFO } from '../data/studioData';

interface ContactSectionProps {
  preselectedService?: string | null;
  preselectedEventType?: string | null;
  onOpenQuickEnquiry?: () => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  requiredServices: string[];
  description: string;
}

const EVENT_TYPE_OPTIONS = [
  ...PORTFOLIO_CATEGORIES.filter((c) => c !== 'All'),
  'Brand launch or commercial',
  'Other visual production',
];

export function ContactSection({
  preselectedService,
  preselectedEventType,
  onOpenQuickEnquiry,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    eventLocation: '',
    requiredServices: [],
    description: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        requiredServices: prev.requiredServices.includes(preselectedService)
          ? prev.requiredServices
          : [...prev.requiredServices, preselectedService],
      }));
      setSubmitted(false);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedEventType) {
      setForm((prev) => ({
        ...prev,
        eventType: preselectedEventType,
      }));
      setSubmitted(false);
    }
  }, [preselectedEventType]);

  const toggleService = (title: string) => {
    setForm((prev) => {
      const exists = prev.requiredServices.includes(title);
      return {
        ...prev,
        requiredServices: exists
          ? prev.requiredServices.filter((s) => s !== title)
          : [...prev.requiredServices, title],
      };
    });
    if (errors.requiredServices) {
      setErrors((prev) => ({ ...prev, requiredServices: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.eventType) nextErrors.eventType = 'Select an event category.';
    if (!form.eventDate) nextErrors.eventDate = 'Select your tentative event date.';
    if (!form.eventLocation.trim()) {
      nextErrors.eventLocation = 'Enter the event city or venue area.';
    }
    if (form.requiredServices.length === 0) {
      nextErrors.requiredServices = 'Choose at least one production service.';
    }
    if (form.description.trim().length < 12) {
      nextErrors.description = 'Share a brief note about your event and vision.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello FRAME THEORY,`,
      `I would like to enquire about an event film / visual production project.`,
      form.name ? `Name: ${form.name}` : '',
      form.eventType ? `Event Type: ${form.eventType}` : '',
      form.eventDate ? `Date: ${form.eventDate}` : '',
      form.eventLocation ? `Location: ${form.eventLocation}` : '',
      form.requiredServices.length
        ? `Services: ${form.requiredServices.join(', ')}`
        : '',
      form.description ? `Brief: ${form.description}` : '',
    ].filter(Boolean);

    return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-[#F3F0E9]/10 bg-[#101010] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Top Call-to-Action Banner */}
        <div className="mb-14 grid grid-cols-1 gap-8 border-b border-[#F3F0E9]/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#B58B58] uppercase">
              Book a Project
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F0E9] md:text-5xl">
              Let’s Frame Your Next Story.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#77766F] md:text-base">
              Share your event date, venue city, and visual goals. Our Chennai production team
              responds within 24 hours with availability and a tailored shoot plan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Studio Channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div className="space-y-6">
              <div className="border border-[#F3F0E9]/10 bg-[#171716] p-6">
                <p className="text-xs font-medium tracking-wider text-[#B58B58] uppercase">
                  Direct Channels
                </p>
                <div className="mt-5 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B58]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F3F0E9]">Studio Base</p>
                      <p className="mt-0.5 text-xs text-[#77766F]">{STUDIO_INFO.city}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B58]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F3F0E9]">Production Desk</p>
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="mt-0.5 block text-xs text-[#77766F] transition-colors hover:text-[#F3F0E9]"
                      >
                        {STUDIO_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp & Instagram Direct Links */}
                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-[#B58B58]/50 bg-[#B58B58]/10 px-4 py-3 text-sm font-medium text-[#F3F0E9] transition-colors hover:bg-[#B58B58] hover:text-[#101010]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm font-medium text-[#F3F0E9]/85 transition-colors hover:border-[#F3F0E9]/45 hover:text-[#F3F0E9]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      <span>Instagram ({STUDIO_INFO.instagramHandle})</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {onOpenQuickEnquiry && (
                    <button
                      type="button"
                      onClick={onOpenQuickEnquiry}
                      className="inline-flex items-center justify-between border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm font-medium text-[#F3F0E9]/85 transition-colors hover:border-[#B58B58] hover:text-[#B58B58] cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <PhoneCall className="h-4 w-4" aria-hidden="true" />
                        <span>Quick Message / Request Callback</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="border border-[#F3F0E9]/10 bg-[#171716] p-6">
                <p className="font-display text-sm font-semibold text-[#F3F0E9]">
                  Production Scope Note
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#77766F]">
                  FRAME THEORY specializes strictly in cinema, photography, and post-production.
                  We do not provide venue booking, catering, staging, or sound system rentals.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Project Enquiry Form */}
          <div className="border border-[#F3F0E9]/12 bg-[#171716] p-6 md:p-10 lg:col-span-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-8"
                >
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#B58B58]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span>Project Enquiry Prepared</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#F3F0E9] md:text-3xl">
                    Thank you, {form.name}.
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F3F0E9]/80">
                    Your production brief for <span className="text-[#F3F0E9]">{form.eventType}</span> in{' '}
                    <span className="text-[#F3F0E9]">{form.eventLocation}</span> on{' '}
                    <span className="text-[#F3F0E9] tabular-nums">{form.eventDate}</span> has been
                    recorded. For immediate scheduling confirmation, forward your brief directly to
                    our WhatsApp desk below.
                  </p>

                  <div className="mt-6 border border-[#F3F0E9]/10 bg-[#101010] p-5 text-xs text-[#F3F0E9]/80 space-y-2">
                    <p>
                      <span className="text-[#77766F]">Services Requested:</span>{' '}
                      {form.requiredServices.join(' · ')}
                    </p>
                    <p>
                      <span className="text-[#77766F]">Contact:</span> {form.phone} · {form.email}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 bg-[#B58B58] px-6 py-3.5 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#CCA473]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Brief on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          eventType: '',
                          eventDate: '',
                          eventLocation: '',
                          requiredServices: [],
                          description: '',
                        });
                      }}
                      className="border border-[#F3F0E9]/20 px-6 py-3.5 text-sm font-medium text-[#F3F0E9] transition-colors hover:border-[#F3F0E9]/50 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label htmlFor="ft-name" className="block text-xs font-medium text-[#F3F0E9]/85">
                        Name *
                      </label>
                      <input
                        id="ft-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your full name"
                        className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] placeholder-[#77766F] transition-colors focus:border-[#B58B58] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label htmlFor="ft-phone" className="block text-xs font-medium text-[#F3F0E9]/85">
                        Phone Number (WhatsApp) *
                      </label>
                      <input
                        id="ft-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98400 00000"
                        className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] placeholder-[#77766F] transition-colors focus:border-[#B58B58] focus:outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label htmlFor="ft-email" className="block text-xs font-medium text-[#F3F0E9]/85">
                        Email *
                      </label>
                      <input
                        id="ft-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@domain.com"
                        className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] placeholder-[#77766F] transition-colors focus:border-[#B58B58] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Event Type */}
                    <div>
                      <label htmlFor="ft-event-type" className="block text-xs font-medium text-[#F3F0E9]/85">
                        Event Type *
                      </label>
                      <select
                        id="ft-event-type"
                        value={form.eventType}
                        onChange={(e) => {
                          setForm({ ...form, eventType: e.target.value });
                          if (errors.eventType) setErrors({ ...errors, eventType: undefined });
                        }}
                        className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] transition-colors focus:border-[#B58B58] focus:outline-none"
                      >
                        <option value="">Select event category</option>
                        {EVENT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.eventType}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Event Date */}
                    <div>
                      <label htmlFor="ft-date" className="block text-xs font-medium text-[#F3F0E9]/85">
                        Event Date *
                      </label>
                      <input
                        id="ft-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => {
                          setForm({ ...form, eventDate: e.target.value });
                          if (errors.eventDate) setErrors({ ...errors, eventDate: undefined });
                        }}
                        className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] transition-colors focus:border-[#B58B58] focus:outline-none tabular-nums"
                      />
                      {errors.eventDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.eventDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Event Location */}
                    <div>
                      <label htmlFor="ft-location" className="block text-xs font-medium text-[#F3F0E9]/85">
                        Event Location *
                      </label>
                      <input
                        id="ft-location"
                        type="text"
                        value={form.eventLocation}
                        onChange={(e) => {
                          setForm({ ...form, eventLocation: e.target.value });
                          if (errors.eventLocation)
                            setErrors({ ...errors, eventLocation: undefined });
                        }}
                        placeholder="e.g. Chennai, Mahabalipuram, Coimbatore"
                        className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] placeholder-[#77766F] transition-colors focus:border-[#B58B58] focus:outline-none"
                      />
                      {errors.eventLocation && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.eventLocation}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Required Services Multi-Select */}
                  <div>
                    <span className="block text-xs font-medium text-[#F3F0E9]/85">
                      Required Services *
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                      {SERVICES.map((service) => {
                        const checked = form.requiredServices.includes(service.title);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleService(service.title)}
                            className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                              checked
                                ? 'bg-[#B58B58] text-[#101010]'
                                : 'border border-[#F3F0E9]/15 bg-[#101010] text-[#F3F0E9]/80 hover:border-[#F3F0E9]/40'
                            }`}
                          >
                            {service.title}
                          </button>
                        );
                      })}
                    </div>
                    {errors.requiredServices && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.requiredServices}</span>
                      </p>
                    )}
                  </div>

                  {/* Project Description */}
                  <div>
                    <label htmlFor="ft-description" className="block text-xs font-medium text-[#F3F0E9]/85">
                      Project Description *
                    </label>
                    <textarea
                      id="ft-description"
                      rows={4}
                      value={form.description}
                      onChange={(e) => {
                        setForm({ ...form, description: e.target.value });
                        if (errors.description) setErrors({ ...errors, description: undefined });
                      }}
                      placeholder="Tell us about your event schedule, expected audience size, visual references, or turnaround goals..."
                      className="mt-2 w-full border border-[#F3F0E9]/15 bg-[#101010] px-4 py-3 text-sm text-[#F3F0E9] placeholder-[#77766F] transition-colors focus:border-[#B58B58] focus:outline-none"
                    />
                    {errors.description && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E57373]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#77766F]">
                      Typical response within 24 hours · Chennai &amp; Pan-India
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#B58B58] px-7 py-3.5 text-sm font-semibold text-[#101010] transition-colors duration-200 hover:bg-[#CCA473] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Submit Project Enquiry
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
