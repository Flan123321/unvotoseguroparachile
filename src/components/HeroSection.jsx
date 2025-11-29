import { motion } from 'framer-motion';
import { ChevronDown, Shield, Zap, TrendingDown, CheckCircle } from 'lucide-react';

export default function HeroSection() {
    const scrollToNext = () => {
        const nextSection = document.getElementById('problema');
        nextSection?.scrollIntoView({ behavior: 'smooth' });
    };

    const features = [
        { icon: Shield, text: 'Seguridad Blockchain', color: 'text-tech-cyan' },
        { icon: TrendingDown, text: 'Ahorro 70%', color: 'text-green-400' },
        { icon: CheckCircle, text: 'Resultados Instantáneos', color: 'text-blue-400' },
    ];

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-blue-50">
            {/* Subtle animated background pattern */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, #003DA5 1px, transparent 0)`,
                    backgroundSize: '60px 60px'
                }} />
            </div>

            {/* Floating gradient orbs */}
            <motion.div
                className="absolute top-20 right-20 w-96 h-96 bg-tech-cyan/20 rounded-full blur-3xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-20 left-20 w-96 h-96 bg-gov-blue/20 rounded-full blur-3xl"
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
                transition={{ duration: 8, repeat: Infinity }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <div className="text-center">
                    {/* Small badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 bg-gov-blue/10 border border-gov-blue/20 rounded-full px-4 py-2 mb-8"
                    >
                        <Zap className="w-4 h-4 text-gov-blue" />
                        <span className="text-sm font-semibold text-gov-blue">Proyecto Democracia 3.0</span>
                    </motion.div>

                    {/* Main headline - clean and bold */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-6 leading-tight"
                    >
                        Votar seguro.
                        <br />
                        <span className="bg-gradient-to-r from-gov-blue via-tech-cyan to-tech-teal bg-clip-text text-transparent">
                            Ahorrar millones.
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto"
                    >
                        Sistema híbrido de votación con <strong className="text-gov-blue">blockchain</strong> y{' '}
                        <strong className="text-gov-blue">tótems físicos</strong>. Seguridad bancaria, costo mínimo.
                    </motion.p>

                    {/* Feature pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-wrap justify-center gap-4 mb-12"
                    >
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, y: -2 }}
                                className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg border border-gray-200"
                            >
                                <feature.icon className={`w-5 h-5 ${feature.color}`} />
                                <span className="font-semibold text-gray-700">{feature.text}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* CTA Button - BLACK TEXT */}
                    <div className="flex justify-center">
                        <motion.button
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 61, 165, 0.5)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={scrollToNext}
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-gov-blue via-tech-cyan to-tech-teal text-gray-900 px-10 py-5 rounded-full text-lg font-bold shadow-[0_8px_30px_rgba(0,61,165,0.4)] hover:shadow-[0_8px_40px_rgba(0,61,165,0.6)] transition-all"
                        >
                            Ver cómo funciona
                            <ChevronDown className="w-5 h-5" />
                        </motion.button>
                    </div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >
                    <ChevronDown className="w-8 h-8 text-gray-400" />
                </motion.div>
            </div>
        </section>
    );
}
