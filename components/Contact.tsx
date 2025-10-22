import React, { useState, FormEvent } from 'react';
import { EmailIcon, PhoneIcon, LocationIcon } from './Icons';

// --- GOOGLE FORM CONFIGURATION ---
// 1. Create a Google Form with fields for "Name", "Email", and "Message".
// 2. Click the "Send" button, go to the "Send via link" tab (🔗), and copy the link.
// 3. Paste the link and replace 'viewform' with 'formResponse' to get your action URL.
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse'; // 👈 PASTE YOUR URL HERE

// 4. Get the 'entry' IDs for your form fields:
//    - Go to the live form (preview mode).
//    - Right-click on an input field and select "Inspect".
//    - Find the 'name' attribute of the input element (e.g., 'entry.123456789').
const NAME_ENTRY_ID = 'entry.YOUR_NAME_ID';       // 👈 PASTE NAME ENTRY ID HERE
const EMAIL_ENTRY_ID = 'entry.YOUR_EMAIL_ID';      // 👈 PASTE EMAIL ENTRY ID HERE
const MESSAGE_ENTRY_ID = 'entry.YOUR_MESSAGE_ID'; // 👈 PASTE MESSAGE ENTRY ID HERE
// ------------------------------------

const contactDetails = [
  {
    icon: <EmailIcon className="w-10 h-10 text-emerald-400 flex-shrink-0" />,
    title: 'Email',
    value: 'felixachayoonyango@gmail.com',
    href: 'mailto:felixachayoonyango@gmail.com',
  },
  {
    icon: <PhoneIcon className="w-10 h-10 text-emerald-400 flex-shrink-0" />,
    title: 'Phone',
    value: '+254 794-020-096',
    href: 'tel:+254794020096',
  },
  {
    icon: <LocationIcon className="w-10 h-10 text-emerald-400 flex-shrink-0" />,
    title: 'Location',
    value: 'Nairobi',
  },
];

type Status = {
  type: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
};

const Contact: React.FC = () => {
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (GOOGLE_FORM_URL.includes('YOUR_FORM_ID')) {
      setStatus({ type: 'error', message: 'Please configure the Google Form URL in Contact.tsx.' });
      return;
    }
    
    setStatus({ type: 'submitting', message: 'Sending...' });

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const body = new URLSearchParams();
    body.append(NAME_ENTRY_ID, formData.get('name') as string);
    body.append(EMAIL_ENTRY_ID, formData.get('email') as string);
    body.append(MESSAGE_ENTRY_ID, formData.get('message') as string);

    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        body,
        mode: 'no-cors', // This is important for submitting to Google Forms from a browser
      });
      
      setStatus({ type: 'success', message: 'Thank you for your message! I will get back to you shortly.' });
      form.reset();
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ type: 'error', message: 'An error occurred. Please try again later.' });
    } finally {
      setTimeout(() => setStatus({ type: 'idle', message: '' }), 5000);
    }
  };

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <h2 className="text-4xl font-bold text-white mb-8 text-center">Get In Touch</h2>
      <p className="text-center text-stone-400 mb-12 text-lg max-w-3xl mx-auto">
        Have a project in mind or just want to say hello? You can reach me through the channels below or send me a message. I'm always open to discussing new opportunities and collaborations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
        {contactDetails.map((detail) => {
          const content = (
            <>
              {detail.icon}
              <div>
                <h3 className="text-lg font-semibold text-white">{detail.title}</h3>
                <p className="text-stone-400 break-all group-hover:text-emerald-300 transition-colors">{detail.value}</p>
              </div>
            </>
          );
          
          if (detail.href) {
            return (
              <a
                key={detail.title}
                href={detail.href}
                className="group bg-stone-800 p-6 rounded-lg flex items-center gap-4 border border-stone-700 transition-all duration-300 hover:border-emerald-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10"
              >
                {content}
              </a>
            )
          }

          return (
             <div
                key={detail.title}
                className="group bg-stone-800 p-6 rounded-lg flex items-center gap-4 border border-stone-700"
              >
                {content}
              </div>
          )

        })}
      </div>

      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full">
              <label htmlFor="name" className="block text-sm font-medium text-stone-300 mb-2">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Felix Onyango"
              />
            </div>
            <div className="w-full">
              <label htmlFor="email" className="block text-sm font-medium text-stone-300 mb-2">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-stone-300 mb-2">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="I'd like to discuss a project..."
            ></textarea>
          </div>
          <div className="text-center">
            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-emerald-600 transition-transform transform hover:scale-105 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 disabled:bg-stone-600 disabled:cursor-wait"
            >
              {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
        {status.type !== 'idle' && status.message && (
          <p className={`mt-6 text-center animate-fade-in-up ${
            status.type === 'success' ? 'text-emerald-400' : 
            status.type === 'error' ? 'text-red-400' : 'text-stone-400'
          }`}>{status.message}</p>
        )}
      </div>
    </section>
  );
};

export default Contact;
