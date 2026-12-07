import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, MessageCircle, PhoneCall, AlertCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface QuickEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullBooking: () => void;
}

export function QuickEnquiryModal({
  isOpen,
  onClose,
  onOpenFullBooking,
}: QuickEnquiryModalProps) {
  const [query, setQuery] = useState('');
  const [callbackMode, setCallbackMode] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (callbackMode) {
      const digits = callbackPhone.replace(/\D/g, '');
      if (digits.length < 10) {
        setError('Please enter a valid 10-digit phone number.');
        return;
      }
    } else if (query.trim().length < 5) {
      setError('Please enter your event requirement or question.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    callbackMode
      ? `Hello FRAME THEORY, please call me back on ${callbackPhone}.`
      : `Hello FRAME THEORY, I have a query: ${query || 'Enquiring about event film coverage.'}`
  )}`;

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#101010]/80 p-4 backdrop-blur-sm"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl border border-[#101010]/15 bg-[#F3F0E9] p-7 text-[#101010] shadow-2xl md:p-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close message popup"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center text-[#77766F] transition-colors hover:text-[#101010] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58]"
            >
              <X className="h-6 w-6" />
            </button>

            {submitted ? (
              <div className="py-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E693A]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>Message Received</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#101010]">
                  We’ll be right with you.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77766F]">
                  {callbackMode
                    ? `Our Chennai studio coordinator will call ${callbackPhone} shortly.`
                    : 'Thank you for reaching out. For instant confirmation, you can also open your message directly in WhatsApp.'}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#101010] px-5 py-3 text-xs font-semibold tracking-wider text-[#F3F0E9] uppercase transition-colors hover:bg-[#B58B58] hover:text-[#101010]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      resetAndClose();
                      onOpenFullBooking();
                    }}
                    className="border border-[#101010]/25 px-5 py-3 text-xs font-semibold tracking-wider text-[#101010] uppercase transition-colors hover:border-[#101010] cursor-pointer"
                  >
                    Open Full Booking Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2
                  id="quick-enquiry-title"
                  className="pr-8 font-display text-2xl font-bold leading-tight text-[#101010] md:text-3xl"
                >
                  Looking for something specific?
                  <span className="mt-1 block text-[#B58B58]">
                    We’re just a message away.
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium text-[#77766F]">
                  {callbackMode
                    ? 'Enter your phone number for a quick call back from our Chennai desk.'
                    : 'Share your query for personalised assistance.'}
                </p>

                {callbackMode ? (
                  <div className="mt-3">
                    <label htmlFor="quick-callback-phone" className="sr-only">
                      Phone number for callback
                    </label>
                    <input
                      id="quick-callback-phone"
                      type="tel"
                      value={callbackPhone}
                      onChange={(e) => {
                        setCallbackPhone(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="+91 98400 00000"
                      className="w-full border-2 border-[#101010] bg-white px-4 py-3.5 text-sm text-[#101010] placeholder-[#77766F]/70 focus:border-[#B58B58] focus:outline-none tabular-nums"
                    />
                  </div>
                ) : (
                  <div className="mt-3">
                    <label htmlFor="quick-enquiry-textarea" className="sr-only">
                      Enter your requirement here
                    </label>
                    <textarea
                      id="quick-enquiry-textarea"
                      rows={4}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your requirement here..."
                      className="w-full resize-none border-2 border-[#101010] bg-white px-4 py-3.5 text-sm text-[#101010] placeholder-[#77766F]/70 focus:border-[#B58B58] focus:outline-none"
                    />
                  </div>
                )}

                {error && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-[#101010] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#B58B58] hover:text-[#101010] cursor-pointer"
                  >
                    {callbackMode ? 'Request Call Back' : 'Send Message'}
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#101010]/25 px-5 py-3 text-xs font-semibold tracking-[0.1em] text-[#101010] uppercase transition-colors hover:border-[#B58B58] hover:text-[#8E693A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Bottom Quick Actions matching reference layout */}
                <div className="mt-6 space-y-2 border-t border-[#101010]/10 pt-5 text-sm text-[#77766F]">
                  <p>
                    {callbackMode ? 'Prefer writing a message? ' : 'Want a call back? '}
                    <button
                      type="button"
                      onClick={() => {
                        setCallbackMode((prev) => !prev);
                        setError('');
                      }}
                      className="font-semibold text-[#B58B58] underline underline-offset-4 transition-colors hover:text-[#101010] cursor-pointer"
                    >
                      {callbackMode ? 'Switch to message' : 'Click here'}
                    </button>
                  </p>

                  <p className="flex flex-wrap items-center gap-1.5">
                    <span>In a hurry?</span>
                    <a
                      href={`tel:${STUDIO_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#B58B58] underline underline-offset-4 transition-colors hover:text-[#101010] tabular-nums"
                    >
                      <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call us now {STUDIO_INFO.phoneDisplay}</span>
                    </a>
                  </p>

                  <p className="pt-1 text-xs italic text-[#77766F]">
                    *Please keep 0 or +91 before the number you dial.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
