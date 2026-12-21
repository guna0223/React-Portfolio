import React, { useState } from 'react';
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
    showToast('Copied', 'Email copied to clipboard.', 'success');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Missing fields', 'Fill in name, email, and message.', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Sent', 'Message transmitted via contact.sh.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">./contact.sh</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pl-0 sm:pl-2">
        {/* Direct endpoints */}
        <div className="md:col-span-5 space-y-5 text-xs sm:text-[13px]">
          <dl className="space-y-3">
            <div>
              <dt className="text-terminal-text-muted mb-0.5">email:</dt>
              <dd className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href={personalInfo.social.email}
                  className="text-terminal-text hover:text-terminal-green break-all"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="term-link text-xs"
                >
                  {copiedEmail ? 'copied' : 'copy'}
                </button>
              </dd>
            </div>

            <div>
              <dt className="text-terminal-text-muted mb-0.5">phone:</dt>
              <dd className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-terminal-text">{personalInfo.phone}</span>
                <a
                  href={personalInfo.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link text-xs"
                >
                  whatsapp
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-terminal-text-muted mb-0.5">location:</dt>
              <dd className="text-terminal-text">{personalInfo.location}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3 border-t border-terminal-border">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="term-link"
            >
              github
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="term-link"
            >
              linkedin
            </a>
          </div>
        </div>

        {/* Minimal CLI Form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs text-terminal-text-muted mb-1">
                name:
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
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs text-terminal-text-muted mb-1">
                email:
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@domain.com"
                className="term-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs text-terminal-text-muted mb-1">
              subject:
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="Role / Project"
              className="term-input"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs text-terminal-text-muted mb-1">
              message:
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Write your message..."
              className="term-input resize-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="term-link term-link--accent disabled:opacity-60"
            >
              {isSubmitting ? 'sending...' : './send_message.sh'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
