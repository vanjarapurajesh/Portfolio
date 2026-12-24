import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { personalInfo } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    showToast(`${type === 'email' ? 'Email address' : 'Phone number'} copied to clipboard!`);
    setTimeout(() => setCopiedType(null), 3000);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    if (![name, email, subject, message].every(value => value.trim())) {
      showToast('Please fill out all required fields.');
      return;
    }
    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      // Public form identifier issued by FormSubmit for use in a form action.
      const response = await fetch('https://formsubmit.co/ajax/a1c1d9cfc2ce8be3807c0e4f658b37e6', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(), email: email.trim(),
          _subject: 'Portfolio Contact: ' + subject.trim(),
          message: message.trim()
        }),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || ![true, 'true'].includes(result?.success)) {
        setStatus('failed');
        return;
      }
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  return (
    <section id="contact" className="py-20 relative bg-[#0F172A]">
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Contact <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 through-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
          <p className="mt-5 text-slate-400 text-sm sm:text-base leading-relaxed font-light">
            Got an opening, a freelance proposal, or a general engineering query? Send me a message below.
          </p>
        </div>

        {/* 2 Column Form + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Details Column (Left - 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-lg text-white mb-6">
              Get In Touch
            </h3>

            {/* Glass contacts details list */}
            <div className="space-y-4">
              
              {/* Email list node */}
              <div className="glass p-5 rounded-2xl flex items-center justify-between group border border-white/10 hover:border-white/20 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 leading-none">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-cyan-400 transition-colors mt-1 block font-mono"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className="p-2 rounded-lg bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy Email Address"
                >
                  {copiedType === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone list node */}
              <div className="glass p-5 rounded-2xl flex items-center justify-between group border border-white/10 hover:border-white/20 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 leading-none">
                      Phone Number
                    </span>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-blue-400 transition-colors mt-1 block font-mono"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  className="p-2 rounded-lg bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedType === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location list node */}
              <div className="glass p-5 rounded-2xl flex items-center space-x-4 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-orange-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 leading-none">
                    Office Location
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white mt-1 block">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Form Column (Right - 7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative">
              <h3 className="font-display font-bold text-lg text-white mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} onChange={() => setStatus("idle")}>
                <fieldset disabled={status === "sending"} className="space-y-4 min-w-0">
                  {/* Name field */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1.5 font-bold">
                        Full Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        name="name" value={name} maxLength={100}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full text-xs sm:text-sm bg-slate-950/60 border border-white/10 rounded-xl p-3 text-white focus:border-cyan-400 focus:ring-0"
                      />
                    </div>

                    {/* Email field */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1.5 font-bold">
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        name="email" value={email} maxLength={254}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full text-xs sm:text-sm bg-slate-950/60 border border-white/10 rounded-xl p-3 text-white focus:border-cyan-400 focus:ring-0"
                      />
                    </div>
                  </div>

                  {/* Subject field */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1.5 font-bold">
                      subject <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      name="subject" value={subject} maxLength={150}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Opportunity / Project Collaboration"
                      className="w-full text-xs sm:text-sm bg-slate-950/60 border border-white/10 rounded-xl p-3 text-white focus:border-cyan-400 focus:ring-0"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1.5 font-bold">
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      name="message" value={message} maxLength={5000}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message here..."
                      className="w-full text-xs sm:text-sm bg-slate-950/60 border border-white/10 rounded-xl p-3 text-white focus:border-cyan-400 focus:ring-0"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 hover:from-blue-500 hover:to-cyan-400 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2 group transition-all"
                    >
                      <span>{status === 'sending' ? 'Sending...' : 'Submit'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>

                </fieldset>
                <div role="status" aria-live="polite" className="text-sm leading-relaxed">
                  {status === 'sent' && <p className="mt-4 text-emerald-300">Thanks! Your message was accepted for delivery.</p>}
                  {status === 'failed' && <p className="mt-4 text-rose-200">
                    Delivery could not be confirmed. Your message is still here. Email{' '}
                    <a className="underline break-all" href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}>{personalInfo.email}</a> directly.
                  </p>}
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>

      {/* Persistent Clipboard Notification Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] border border-cyan-500/40 px-4 py-3 rounded-xl flex items-center space-x-2.5 shadow-2.5D shadow-black animate-slide-up">
          <div className="w-5 h-5 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <Check className="w-3 h-3" />
          </div>
          <span className="text-xs font-mono font-medium text-slate-200">
            {toastMessage}
          </span>
        </div>
      )}
    </section>
  );
}
