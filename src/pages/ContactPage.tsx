import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Github } from 'lucide-react';
import { Button, Input } from '../components';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Le nom est requis';
    }

    if (!email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Veuillez entrer un email valide';
    }

    if (!subject.trim()) {
      newErrors.subject = 'Le sujet est requis';
    }

    if (!message.trim()) {
      newErrors.message = 'Le message est requis';
    } else if (message.length < 10) {
      newErrors.message = 'Le message doit contenir au moins 10 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Envoyez-nous un email',
      content: 'Ibrahima.dev@proton.me',
      subtitle: 'Nous répondons sous 24 heures',
    },
    {
      icon: Phone,
      title: 'Appelez-nous',
      content: '+221 77 839 24 67',
      subtitle: 'Lun-Ven, 9h-18h',
    },
    {
      icon: MapPin,
      title: 'Rendez-nous visite',
      content: 'En ligne dans le monde entier',
      subtitle: 'Plateforme 100% numérique',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-24 pb-16 bg-white dark:bg-dark-900"
    >
      <section className="section-padding bg-gradient-to-br from-beige-50 via-white to-primary-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 dark:text-white mb-4">
              Contactez-nous
            </h1>
            <p className="text-lg text-dark-600 dark:text-dark-400">
              Vous avez une question ou un retour ? Nous serions ravis de vous entendre.
              Notre équipe est là pour vous aider.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-dark-50 dark:bg-dark-800 border border-dark-100 dark:border-dark-700"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-2">
                  {info.title}
                </h3>
                <p className="text-primary-500 font-medium mb-1">{info.content}</p>
                <p className="text-sm text-dark-500 dark:text-dark-400">{info.subtitle}</p>
              </motion.div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-800 rounded-2xl shadow-xl border border-dark-100 dark:border-dark-700 p-8"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-semibold text-dark-900 dark:text-white mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-dark-600 dark:text-dark-400 mb-6">
                    Merci de nous avoir contactés. Nous vous répondrons dans les 24 heures.
                  </p>
                  <Button onClick={() => setSubmitted(false)}>
                    Envoyer un autre message
                  </Button>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white mb-6 text-center">
                    Envoyez-nous un message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Input
                          label="Votre nom"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ibrahima Camara"
                          error={errors.name}
                          required
                        />
                      </div>
                      <div>
                        <Input
                          label="Adresse email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vous@exemple.com"
                          error={errors.email}
                          required
                        />
                      </div>
                    </div>

                    <Input
                      label="Sujet"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Comment pouvons-nous vous aider ?"
                      error={errors.subject}
                      required
                    />

                    <div>
                      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                        placeholder="Dites-nous en plus sur votre demande..."
                        className={`
                          w-full px-4 py-3 rounded-lg border transition-all duration-200
                          bg-white text-dark-900 placeholder-dark-400
                          focus:outline-none focus:ring-2 focus:ring-primary-500/50
                          focus:border-primary-500 resize-none
                          dark:bg-dark-700 dark:text-white dark:placeholder-dark-400
                          dark:border-dark-600
                          ${errors.message
                            ? 'border-red-500'
                            : 'border-dark-200'
                          }
                        `}
                      />
                      {errors.message && (
                        <p className="mt-2 text-sm text-red-500">{errors.message}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      loading={loading}
                      icon={<Send className="w-4 h-4" />}
                      iconPosition="right"
                      fullWidth
                    >
                      Envoyer le message
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-50 dark:bg-dark-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <MessageCircle className="w-12 h-12 text-primary-500 mx-auto mb-4" />
            <h2 className="text-2xl font-display font-bold text-dark-900 dark:text-white mb-2">
              Besoin d'une aide immédiate ?
            </h2>
            <p className="text-dark-600 dark:text-dark-400 mb-6">
              Consultez notre FAQ complet pour des réponses instantanées aux questions fréquentes.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button variant="secondary">Parcourir la FAQ</Button>
              <a
                href="https://github.com/Cami25-code"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium border border-dark-200 dark:border-dark-700 text-dark-900 dark:text-white hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
              >
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
