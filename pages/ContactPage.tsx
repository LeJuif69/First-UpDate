import React from 'react';
import Section from '../components/Section';
import ContactForm from '../components/ContactForm';
import { FacebookIcon, InstagramIcon, YoutubeIcon, WhatsAppIcon } from '../components/Icons';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';

const ContactPage: React.FC = () => {
  // Remplacez ces informations par les vôtres
  const contactInfo = {
    address: 'Rue Nachtigall, Yaoundé, Cameroun',
    emails: {
      contact: 'contact@alaizopays.art',
      booking: 'booking@alaizopays.art',
      training: 'formation@alaizopays.art',
    },
    socials: {
      facebook: 'https://www.facebook.com/alaizprod',
      instagram: 'https://www.instagram.com/alaizprod',
      youtube: 'https://www.youtube.com/c/alaizprod',
      whatsapp: 'https://wa.me/237699999999',
    },
  };

  return (
    <>
      <MetaTags
        title="Contact | A LAIZ Prod"
        description="Contactez A LAIZ Prod pour toute question, projet, réservation ou inscription à nos formations."
      />
      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">Contact</h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Une question, un projet ? Contactez-nous.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          <div className="bg-alaiz-dark p-8 rounded-lg border border-alaiz-gold/20">
            <h3 className="text-3xl font-playfair font-bold text-alaiz-gold-light mb-6">Envoyez-nous un message</h3>
            <ContactForm />
          </div>
          <div className="space-y-8 text-lg">
            <div>
              <h4 className="text-2xl font-playfair font-bold text-alaiz-gold-light mb-3">Emails</h4>
              <div className="space-y-2">
                <p>
                  <strong className="font-semibold text-alaiz-cream/90">Général :</strong><br />
                  <a href={`mailto:${contactInfo.emails.contact}`} className="text-alaiz-cream/80 hover:text-alaiz-gold-light transition-colors">{contactInfo.emails.contact}</a>
                </p>
                <p>
                  <strong className="font-semibold text-alaiz-cream/90">Réservations :</strong><br />
                  <a href={`mailto:${contactInfo.emails.booking}`} className="text-alaiz-cream/80 hover:text-alaiz-gold-light transition-colors">{contactInfo.emails.booking}</a>
                </p>
                <p>
                  <strong className="font-semibold text-alaiz-cream/90">Formations :</strong><br />
                  <a href={`mailto:${contactInfo.emails.training}`} className="text-alaiz-cream/80 hover:text-alaiz-gold-light transition-colors">{contactInfo.emails.training}</a>
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-2xl font-playfair font-bold text-alaiz-gold-light mb-2">Adresse</h4>
              <p className="text-alaiz-cream/80">{contactInfo.address}</p>
            </div>
            <div>
              <h4 className="text-2xl font-playfair font-bold text-alaiz-gold-light mb-2">Réseaux Sociaux</h4>
              <div className="flex space-x-4 mt-2">
                <a href={contactInfo.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-alaiz-cream/70 hover:text-alaiz-gold transition-colors"><FacebookIcon className="w-8 h-8" /></a>
                <a href={contactInfo.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-alaiz-cream/70 hover:text-alaiz-gold transition-colors"><InstagramIcon className="w-8 h-8" /></a>
                <a href={contactInfo.socials.youtube} target="_blank" rel="noopener noreferrer" className="text-alaiz-cream/70 hover:text-alaiz-gold transition-colors"><YoutubeIcon className="w-8 h-8" /></a>
                <a href={contactInfo.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="text-alaiz-cream/70 hover:text-alaiz-gold transition-colors"><WhatsAppIcon className="w-8 h-8" /></a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ContactPage;
