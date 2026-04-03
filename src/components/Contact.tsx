import React, { useState } from 'react';
import { motion } from 'motion/react';

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    if (!formData.firstName.trim()) {
      setErrorMessage('Please enter your first name.');
      return false;
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email address.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return false;
    }
    if (!formData.message.trim()) {
      setErrorMessage('Please enter your message.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!validateForm()) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('https://formsubmit.co/ajax/customer@ruhanisouq.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          _subject: `New Contact Form Message from ${formData.firstName}`,
          _template: 'table',
        }),
      });

      const data = await response.json();

      if (data.success === 'true' || data.success === true || response.ok) {
        setStatus('success');
        setFormData({ firstName: '', lastName: '', phone: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
      setErrorMessage('Failed to send message. Please try emailing us directly at customer@ruhanisouq.com');
    }
  };

  return (
    <section className="bg-[#F4F7F2] py-16 md:py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-[64px] font-serif leading-[1] text-[#0D4008] mb-6 md:mb-8">
            We'd Love to <br /> Hear From You
          </h2>
          <p className="text-lg md:text-xl text-[#0D4008]/80 mb-8 md:mb-12 max-w-md">
            Have a question or need help? We're always happy to connect.
          </p>
          
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#0D4008]/60 block mb-2">Get in Touch:</span>
              <a href="mailto:customer@ruhanisouq.com" className="text-xl font-medium text-[#0D4008] hover:underline">
                customer@ruhanisouq.com
              </a>
            </div>
            <div className="text-[#0D4008]/80">
              <p>21515 Hawthorne Blvd, Suite 200</p>
              <p>Torrance, CA 90503</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#0D4008] p-8 md:p-12 rounded-[32px]"
        >
          {/* Success Message */}
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-[#00853E] text-white px-6 py-4 rounded-lg flex items-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">Message sent successfully! We'll get back to you soon.</span>
            </motion.div>
          )}

          {/* Error Message */}
          {status === 'error' && errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-red-500/20 border border-red-400/30 text-red-200 px-6 py-4 rounded-lg flex items-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">{errorMessage}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <input 
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name *" 
                  className="w-full bg-white px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00853E] transition-shadow"
                  required
                />
              </div>
              <div className="space-y-2">
                <input 
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name" 
                  className="w-full bg-white px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00853E] transition-shadow"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <input 
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone number" 
                  className="w-full bg-white px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00853E] transition-shadow"
                />
              </div>
              <div className="space-y-2">
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email *" 
                  className="w-full bg-white px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00853E] transition-shadow"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Comment *" 
                rows={4}
                className="w-full bg-white px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00853E] transition-shadow resize-none"
                required
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={status === 'sending'}
              className={`
                bg-[#00853E] text-white px-10 py-4 rounded-lg font-medium 
                hover:bg-[#00a64e] transition-all duration-300
                disabled:opacity-70 disabled:cursor-not-allowed
                flex items-center justify-center gap-3 min-w-[180px]
              `}
            >
              {status === 'sending' ? (
                <>
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </>
              ) : (
                'Send message'
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
