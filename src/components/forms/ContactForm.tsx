'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { Honeypot } from './Honeypot';
import { submitRequest } from './submitRequest';

const EMPTY_FORM = { name: '', email: '', phone: '', subject: '', message: '', website: '' };

export const ContactForm = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const { subject, message, ...contact } = formData;
    const sent = await submitRequest(
      { kind: 'message', ...contact, details: { Sujet: subject, Message: message } },
      `Nouveau message de ${contact.name} - ${subject}`,
    );
    setLoading(false);

    if (sent) {
      toast.success('Votre message a bien été envoyé ! Notre équipe vous contactera rapidement.');
      setFormData(EMPTY_FORM);
    } else {
      toast.error('Votre message n\'est pas parti. Vérifiez votre connexion internet, puis réessayez.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
    <Honeypot value={formData.website} onChange={handleChange} />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="flex flex-col">
        <label htmlFor="name" className="text-sm font-medium text-petrol mb-2">
          Nom complet *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="field"
          placeholder="Ex: Amadou Diallo"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="email" className="text-sm font-medium text-petrol mb-2">
          Adresse Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="field"
          placeholder="Ex: amadou@gmail.com"
        />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="flex flex-col">
        <label htmlFor="phone" className="text-sm font-medium text-petrol mb-2">
          Téléphone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="field"
          placeholder="Ex: +224 614 92 30 15"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="subject" className="text-sm font-medium text-petrol mb-2">
          Sujet *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          className="field"
          placeholder="Ex: Demande d'informations"
        />
      </div>
    </div>

    <div className="flex flex-col">
      <label htmlFor="message" className="text-sm font-medium text-petrol mb-2">
        Votre Message *
        </label>
      <textarea
        id="message"
        name="message"
        required
        rows={5}
        value={formData.message}
        onChange={handleChange}
        className="field resize-y"
        placeholder="Dites-nous en plus sur vos besoins..."
      />
    </div>

    <Button type="submit" variant="primary" disabled={loading} className="w-full gap-2 justify-center">
      {loading ? 'Envoi en cours...' : 'Envoyer le message'} <Send size={16} />
    </Button>
  </form>
  );
};
