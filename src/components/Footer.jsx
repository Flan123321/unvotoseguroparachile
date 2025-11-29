import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
    const socialLinks = [
        { icon: Github, href: '#', label: 'GitHub' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
    ];

    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-gov-blue-dark to-black text-white py-16 overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-10">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-tech-cyan rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: 2 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Tecnología disponible{' '}
                        <span className="bg-gradient-to-r from-tech-cyan to-tech-teal bg-clip-text text-transparent">
                            hoy
                        </span>.
                        <br />
                        Voluntad necesaria{' '}
                        <span className="bg-gradient-to-r from-tech-cyan to-tech-teal bg-clip-text text-transparent">
                            ahora
                        </span>.
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
                        Este proyecto es una propuesta ciudadana para modernizar la democracia chilena
                        con eficiencia fiscal y seguridad digital.
                    </p>

                    {/* Contact CTA */}
                    <motion.a
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 188, 212, 0.5)' }}
                        whileTap={{ scale: 0.95 }}
                        href="mailto:contacto@democracia3.cl"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-tech-cyan to-tech-teal text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                    >
                        <Mail className="w-6 h-6" />
                        ¿Quieres saber más? Contáctanos
                    </motion.a>
                </motion.div>

                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-300 text-sm">
                            © 2025 Proyecto Democracia 3.0 - Chile
                        </p>

                        <div className="flex gap-6">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    href={social.href}
                                    className="text-gray-400 hover:text-tech-cyan transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-6 h-6" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center text-gray-300 text-sm mt-6 flex items-center justify-center gap-2"
                    >
                        Hecho con{' '}
                        <motion.span
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <Heart className="w-4 h-4 text-red-500 fill-current" />
                        </motion.span>
                        {' '}para Chile
                    </motion.p>
                </div>
            </div>
        </footer>
    );
}
