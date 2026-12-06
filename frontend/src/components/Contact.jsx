import { motion } from 'framer-motion';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { contactContent } from '../../lib/data';

const icons = {
  Email: Mail,
  GitHub: Github,
  LinkedIn: Linkedin,
};

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email.';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Please add a short message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || 'Unable to send your message.');
      }
      toast.success('Thanks for reaching out. I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Message could not be sent. Please email me directly instead.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.section
      id="contact"
      className="section contact-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">07 / CONTACT</span>
          <h2 className="section-title">Have a project or <span>opportunity in mind?</span></h2>
          <p className="section-description">{contactContent.description}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-copy">
            <h3>Let’s connect.</h3>
            <p>
              The best way to reach me is by email or LinkedIn. You can also explore my code and project work on GitHub.
            </p>
            <div className="contact-social-list">
              {contactContent.socialLinks.map((item) => {
                const Icon = icons[item.name];
                return (
                  <a
                    className="contact-social-link"
                    href={item.url}
                    key={item.name}
                    target={item.name === 'Email' ? undefined : '_blank'}
                    rel={item.name === 'Email' ? undefined : 'noreferrer'}
                  >
                    <span className="contact-social-icon"><Icon size={18} /></span>
                    <span className="contact-social-text"><strong>{item.name}</strong><small>{item.value}</small></span>
                    <ArrowUpRight size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>
                Your name
                <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Name" autoComplete="name" required />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </label>
              <label>
                Email address
                <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </label>
            </div>
            <label>
              Message
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell me a little about what you have in mind..." required />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </label>
            <button className="button button-primary" type="submit" disabled={isSending}>
              <Send size={16} /> {isSending ? 'Sending...' : 'Send message'}
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
