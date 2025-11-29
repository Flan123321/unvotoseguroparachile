import { motion } from 'framer-motion';
import { Smartphone, ScanFace, Database, Monitor, ArrowRight, Zap } from 'lucide-react';

export default function HybridSolution() {
    const digitalPath = [
        { icon: Smartphone, label: 'Smartphone', description: 'App móvil segura' },
        { icon: ScanFace, label: 'Biometría Facial', description: 'Verificación de identidad' },
        { icon: Database, label: 'Blockchain', description: 'Registro inmutable' }
    ];

    const physicalPath = [
        { icon: Monitor, label: 'Tótem de Autoatención', description: 'Acceso físico seguro' },
        { icon: Database, label: 'Blockchain', description: 'Registro inmutable' }
    ];

    const PathFlow = ({ path, title, color, gradient }) => (
        <div className="flex-1">
            <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`text-2xl font-bold mb-8 text-center bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
            >
                {title}
            </motion.h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                {path.map((step, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="group relative"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
                            <div className={`relative backdrop-blur-xl bg-white/90 rounded-2xl p-6 shadow-lg border-2 border-${color}-200 min-w-[180px]`}>
                                <div className={`bg-gradient-to-br ${gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto shadow-lg`}>
                                    <step.icon className="w-7 h-7 text-white" />
                                </div>
                                <p className="text-sm font-bold text-gray-800 text-center mb-1">
                                    {step.label}
                                </p>
                                <p className="text-xs text-gray-600 text-center">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                        {index < path.length - 1 && (
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                                className="hidden md:block"
                            >
                                <motion.div
                                    animate={{ x: [0, 10, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    <ArrowRight className={`w-8 h-8 text-${color}-500`} />
                                </motion.div>
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 right-10 w-96 h-96 bg-tech-cyan rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-tech-teal rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-tech-cyan to-gray-900 bg-clip-text text-transparent mb-6">
                        La Solución Híbrida
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto flex items-center justify-center gap-2">
                        <Zap className="w-5 h-5 text-tech-cyan" />
                        Dos caminos, una misma seguridad. El ciudadano elige cómo participar.
                    </p>
                </motion.div>

                {/* Two paths side by side */}
                <div className="flex flex-col lg:flex-row gap-12 mb-12">
                    <PathFlow
                        path={digitalPath}
                        title="Camino A: Digital"
                        color="tech-cyan"
                        gradient="from-tech-cyan to-blue-500"
                    />

                    <div className="hidden lg:flex items-center justify-center">
                        <div className="w-px h-64 bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
                    </div>

                    <PathFlow
                        path={physicalPath}
                        title="Camino B: Presencial"
                        color="tech-teal"
                        gradient="from-tech-teal to-green-500"
                    />
                </div>

                {/* Key message - FIXED: dark text on white background */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="relative backdrop-blur-xl bg-white/95 rounded-3xl p-8 text-center shadow-2xl border border-gray-200 overflow-hidden"
                >
                    {/* Animated background effect */}
                    <motion.div
                        className="absolute inset-0 opacity-10"
                        animate={{
                            background: [
                                'radial-gradient(circle at 0% 50%, rgba(0, 188, 212, 0.3) 0%, transparent 50%)',
                                'radial-gradient(circle at 100% 50%, rgba(0, 150, 136, 0.3) 0%, transparent 50%)',
                                'radial-gradient(circle at 0% 50%, rgba(0, 188, 212, 0.3) 0%, transparent 50%)',
                            ],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />

                    <div className="relative z-10">
                        <motion.p
                            initial={{ scale: 0.95 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            className="text-2xl md:text-3xl font-bold mb-4 text-gray-900"
                        >
                            "El ciudadano elige cómo votar. El resultado es el mismo."
                        </motion.p>
                        <p className="text-lg text-gray-600 flex items-center justify-center gap-2">
                            <Zap className="w-5 h-5 text-tech-cyan" />
                            Inclusión digital sin dejar a nadie atrás
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
