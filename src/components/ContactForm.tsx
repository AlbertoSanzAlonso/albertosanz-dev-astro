import React, { useState, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

interface ContactFormProps {
    lang: 'es' | 'en';
}

export const ContactForm: React.FC<ContactFormProps> = ({ lang }) => {
    const isEs = lang === 'es';

    const labels = {
        name: isEs ? 'Nombre' : 'Name',
        email: isEs ? 'Correo Electrónico' : 'Email',
        message: isEs ? 'Mensaje' : 'Message',
        send: isEs ? 'Enviar Mensaje' : 'Send Message',
        sending: isEs ? 'Enviando...' : 'Sending...',
        success: isEs ? '¡Mensaje enviado con éxito!' : 'Message sent successfully!',
        error: isEs ? 'Error al enviar el mensaje. Por favor, inténtalo de nuevo.' : 'Failed to send message. Please try again.',
        placeholderMessage: isEs ? 'Mensaje' : 'Message',
    };

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const serviceId = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID || import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_p45vuu8';
            const templateId = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID || import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_okr8a5o';
            const publicKey = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY || import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'shD-JI2vEfKoy-RF8';

            if (!serviceId || !templateId || !publicKey || serviceId === 'YOUR_SERVICE_ID') {
                console.warn('EmailJS not configured. Please check your .env file.');
                throw new Error('EmailJS not configured');
            }

            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: formData.name.trim(),
                    from_email: formData.email.trim().toLowerCase(),
                    message: formData.message.trim(),
                    to_email: 'info@albertosanz.dev',
                },
                publicKey
            );

            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error: any) {
            console.error('FAILED...', error?.text || error?.message || error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                    {labels.name}
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text transition-all"
                    placeholder="John Doe"
                />
            </div>

            {/* Email Field */}
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                    {labels.email}
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text transition-all"
                    placeholder="john@example.com"
                />
            </div>

            {/* Message Field */}
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                    {labels.message}
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text transition-all resize-none"
                    placeholder={labels.placeholderMessage}
                />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
                {status === 'sending' ? labels.sending : labels.send}
            </button>

            {/* Status Messages */}
            {status === 'success' && (
                <div className="p-4 bg-accent/10 border border-accent rounded-lg text-accent text-sm animate-fade-in">
                    {labels.success}
                </div>
            )}
            {status === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm animate-fade-in">
                    {labels.error}
                </div>
            )}
        </form>
    );
};

export default ContactForm;
