import React, { useState } from 'react';
import { supabase, isSupabaseConnected } from '../services/supabaseClient';

type FormState = 'idle' | 'loading' | 'success' | 'error';

const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    if (!isSupabaseConnected || !supabase) {
        console.error("Contact form submission failed: Supabase is not connected.");
        setErrorMessage("Le service de contact est actuellement indisponible. Veuillez réessayer plus tard.");
        setStatus('error');
        return;
    }

    try {
        const { error } = await supabase
            .from('contact_submissions')
            .insert({ name, email, message });

        if (error) {
            throw error;
        }

        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 5000);

    } catch (error: any) {
        console.error("Erreur lors de la soumission du formulaire:", error);
        setErrorMessage("Une erreur est survenue lors de l'envoi. Veuillez réessayer.");
        setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-alaiz-cream/80">Nom</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full bg-alaiz-gray border-alaiz-gold/30 rounded-md shadow-sm py-3 px-4 text-alaiz-white focus:outline-none focus:ring-alaiz-gold focus:border-alaiz-gold"
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-alaiz-cream/80">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full bg-alaiz-gray border-alaiz-gold/30 rounded-md shadow-sm py-3 px-4 text-alaiz-white focus:outline-none focus:ring-alaiz-gold focus:border-alaiz-gold"
          required
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-alaiz-cream/80">Message</label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 block w-full bg-alaiz-gray border-alaiz-gold/30 rounded-md shadow-sm py-3 px-4 text-alaiz-white focus:outline-none focus:ring-alaiz-gold focus:border-alaiz-gold"
          required
        ></textarea>
      </div>
      <div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-alaiz-black bg-alaiz-gold hover:bg-alaiz-gold-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-alaiz-gold-light transition-all duration-300 disabled:bg-alaiz-gray disabled:cursor-not-allowed"
        >
          {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le message'}
        </button>
      </div>
      {status === 'success' && <p className="text-green-400 text-center">Message envoyé avec succès ! Nous vous répondrons bientôt.</p>}
      {status === 'error' && <p className="text-red-400 text-center">{errorMessage}</p>}
    </form>
  );
};

export default ContactForm;