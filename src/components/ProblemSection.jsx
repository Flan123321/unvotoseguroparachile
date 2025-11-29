import { motion, useInView } from 'framer-motion';
import { Truck, Users, Clock, TrendingUp } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

function AnimatedCounter({ target, duration = 2000 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setCount(Math.floor(progress * target));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, target, duration]);

    return <span ref={ref}>{count.toLocaleString('es-CL')}</span>;
}

export default function ProblemSection() {
    const problems = [
        {
            icon: Truck,
            title: 'Logística Compleja',
            description: 'Transporte de papeletas, urnas y material electoral a todo el país',
            gradient: 'from-red-500 to-orange-500'
        },
        {
            icon: Users,
            title: 'Vocales Fatigados',
            description: 'Miles de ciudadanos dedicando su día completo al proceso manual',
            gradient: 'from-orange-500 to-yellow-500'
        },
        {
            icon: Clock,
            title: 'Conteo Lento',
            description: 'Horas de espera para conocer resultados preliminares',
            gradient: 'from-yellow-500 to-red-500'
        }
    ];

    return (
        <section id="problema" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-72 h-72 bg-gov-blue rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-tech-cyan rounded-full blur-3xl" />
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gov-blue to-gray-900 bg-clip-text text-transparent mb-6">
                        El Problema
                    </h2>

                    {/* Animated cost highlight with glassmorphism */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="inline-flex items-center gap-3 backdrop-blur-xl bg-red-50/80 border-2 border-red-200 rounded-2xl px-8 py-4 mb-6 shadow-xl"
                    >
                        <TrendingUp className="w-8 h-8 text-red-600" />
                        <div className="text-left">
                            <p className="text-sm text-red-700 font-medium">Gasto actual por elección</p>
                            <p className="text-3xl font-bold text-red-600">
                                ~$<AnimatedCounter target={50000} /> Millones CLP
                            </p>
                        </div>
                    </motion.div>

                    <p className="text-xl text-gray-600 italic max-w-2xl mx-auto">
                        "El sistema actual funciona, pero a un costo insostenible"
                    </p>
                </motion.div>

                {/* Problem cards with glassmorphism */}
                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{
                                y: -10,
                                rotateX: 5,
                                rotateY: 5,
                            }}
                            className="group relative backdrop-blur-xl bg-white/80 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {/* Gradient border on hover */}
                            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${problem.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`} />

                            <div className={`bg-gradient-to-br ${problem.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                <problem.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {problem.title}
                            </h3>
                            <p className="text-gray-600">
                                {problem.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
