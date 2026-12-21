import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolio';
import { useToast } from '../context/ToastContext';

export const ContactSection = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    showToast('Success', 'Email copied to clipboard!', 'success');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Error', 'Please fill in name, email, and message fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Dispatched', 'Message transmitted successfully via contact.sh!', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="term-section">
      {/* Authentic Prompt */}
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">./contact.sh</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 mt-6">
        {/* Left Column: Contact Methods Card with generous padding */}
        <div className="lg:col-span-2">
          <div
            className="term-card h-full flex flex-col justify-between"
            style={{ borderRadius: '7px', padding: '34px 30px' }}
          >
            <div>
              <div className="text-terminal-green font-semibold text-xs sm:text-sm uppercase tracking-wider mb-6 pb-4 border-b border-terminal-border font-mono">
                Direct Communication Endpoints
              </div>

              <div className="space-y-5 text-xs sm:text-sm">
                {/* Email Box with generous padding */}
                <div
                  className="rounded-[7px] bg-terminal-panel border border-terminal-border space-y-2.5"
                  style={{ padding: '18px 20px' }}
                >
                  <span className="text-terminal-text-muted block text-xs font-mono">Email:</span>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-terminal-text font-mono text-xs sm:text-sm truncate font-medium">
                      {personalInfo.email}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="term-btn term-btn--sm"
                        style={{ padding: '8px 10px' }}
                        title="Copy email to clipboard"
                      >
                        {copiedEmail ? <Check size={13} className="text-terminal-green" /> : <Copy size={13} />}
                      </button>
                      <a
                        href={personalInfo.social.email}
                        className="term-btn term-btn--sm"
                        style={{ padding: '8px 10px' }}
                        title="Open email client"
                      >
                        <Mail size={13} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone Box with generous padding */}
                <div
                  className="rounded-[7px] bg-terminal-panel border border-terminal-border space-y-2.5"
                  style={{ padding: '18px 20px' }}
                >
                  <span className="text-terminal-text-muted block text-xs font-mono">Phone / WhatsApp:</span>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-terminal-text font-mono text-xs sm:text-sm font-medium">
                      {personalInfo.phone}
                    </span>
                    <a
                      href={personalInfo.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="term-btn term-btn--sm"
                      style={{ padding: '8px 10px' }}
                      title="Open WhatsApp"
                    >
                      <Phone size={13} />
                    </a>
                  </div>
                </div>

                {/* Location Box with generous padding */}
                <div
                  className="rounded-[7px] bg-terminal-panel border border-terminal-border space-y-1.5"
                  style={{ padding: '18px 20px' }}
                >
                  <span className="text-terminal-text-muted block text-xs font-mono">Location:</span>
                  <div className="flex items-center gap-2.5 text-terminal-text font-medium text-xs sm:text-sm">
                    <MapPin size={15} className="text-terminal-blue shrink-0" />
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Network Channels with generous top spacing */}
            <div className="pt-6 mt-8 border-t border-terminal-border">
              <span className="text-terminal-text-muted block text-xs font-mono mb-3.5">Network Channels:</span>
              <div className="flex flex-wrap gap-3.5">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm flex-1"
                  style={{ padding: '11px 18px' }}
                >
                  <GithubIcon size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm term-btn--blue flex-1"
                  style={{ padding: '11px 18px' }}
                >
                  <LinkedinIcon size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form with generous border space */}
        <div className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="term-card space-y-6"
            style={{ borderRadius: '7px', padding: '34px 32px' }}
          >
            <div className="text-terminal-blue font-mono text-xs pb-4 mb-3 border-b border-terminal-border flex items-center justify-between">
              <span className="font-semibold text-sm sm:text-base">contact_form.sh</span>
              <span className="text-terminal-text-muted text-xs bg-terminal-panel px-3 py-1 rounded-[7px] border border-terminal-border">
                POST /api/contact
              </span>
            </div>

            {/* Name and Email Grid with generous gap */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-xs sm:text-sm text-terminal-text-muted font-mono mb-2.5">
                  name:~$
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="term-input"
                  style={{ padding: '14px 18px' }}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs sm:text-sm text-terminal-text-muted font-mono mb-2.5">
                  email:~$
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@domain.com"
                  className="term-input"
                  style={{ padding: '14px 18px' }}
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="contact-subject" className="block text-xs sm:text-sm text-terminal-text-muted font-mono mb-2.5">
                subject:~$
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Job Opportunity / Project Collaboration"
                className="term-input"
                style={{ padding: '14px 18px' }}
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs sm:text-sm text-terminal-text-muted font-mono mb-2.5">
                message:~$
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Write your message here..."
                className="term-input resize-none"
                style={{ padding: '14px 18px' }}
              />
            </div>

            {/* Form Footer Action */}
            <div className="pt-5 border-t border-terminal-border flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-terminal-text-muted font-mono">
                Press send to submit message
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="term-btn term-btn--primary"
                style={{ padding: '12px 26px' }}
              >
                <Send size={14} />
                <span>{isSubmitting ? 'Transmitting...' : '[ ./send_message.sh ]'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
