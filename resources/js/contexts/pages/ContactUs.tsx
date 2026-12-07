import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useForm } from '@inertiajs/react';

import type { JSX } from 'react';

export default function ContactUS() {
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        post('/contact', {
            onSuccess: () => reset(),
        });
    };

    return (
        <>
            {/* Contact Info */}
            <section className="py-10">
                <div className="container mb-8">
                    <h2 className="mb-8 text-center text-3xl font-bold">Contact Us</h2>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {/* Address */}
                        <div className="flex h-full flex-col items-center justify-center rounded-lg bg-green-700 py-6 text-white shadow">
                            <FontAwesomeIcon icon={faMapMarkerAlt} className="mb-4 text-4xl transition-transform duration-300 hover:scale-110" />
                            <p className="text-center">Kupondole, Lalitpur, Nepal</p>
                        </div>

                        {/* Phone */}
                        <div className="flex h-full flex-col items-center justify-center rounded-lg bg-green-700 py-6 text-white shadow">
                            <FontAwesomeIcon icon={faPhone} className="mb-4 text-4xl transition-transform duration-300 hover:scale-110" />
                            <a href="tel:+977015436519" className="text-center hover:underline">
                                +977-01-5436519
                            </a>
                        </div>

                        {/* Email */}
                        <div className="flex h-full flex-col items-center justify-center rounded-lg bg-green-700 py-6 text-white shadow">
                            <FontAwesomeIcon icon={faEnvelope} className="mb-4 text-4xl transition-transform duration-300 hover:scale-110" />
                            <a href="mailto:bindabasinikrishicompany@gmail.com" className="text-center hover:underline">
                                bindabasinikrishicompany@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="bg-green-50 py-10">
                <div className="container">
                    <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg">
                        <h3 className="mb-6 text-2xl font-bold">Send Us a Message</h3>

                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid gap-6 sm:grid-cols-2">
                                {/* Name */}
                                <div>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Your Name"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-green-600 focus:outline-none"
                                    />
                                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                                </div>

                                {/* Email */}
                                <div>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="Your Email"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-green-600 focus:outline-none"
                                    />
                                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <input
                                    type="text"
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    placeholder="Subject"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-green-600 focus:outline-none"
                                />
                                {errors.subject && <p className="text-sm text-red-500">{errors.subject}</p>}
                            </div>

                            {/* Message */}
                            <div>
                                <textarea
                                    rows={5}
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Your Message"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-green-600 focus:outline-none"
                                />
                                {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-green-700 px-6 py-3 text-white transition hover:bg-green-800 disabled:opacity-50"
                            >
                                {processing ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Google Map */}
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.9189438235994!2d85.3125108!3d27.6889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1900590f092f%3A0x8d7448ce61b5bc07!2sBindabasini%20Krishi%20Company%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1777308163834!5m2!1sen!2snp"
                width="100%"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                title="map"
            />
        </>
    );
}
