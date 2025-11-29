import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Bell, Sparkles } from 'lucide-react';

// Confetti component
function Confetti() {
    const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1 + Math.random() * 0.5,
        rotation: Math.random() * 360,
        color: ['#00BCD4', '#009688', '#10b981', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 5)]
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {confettiPieces.map((piece) => (
                <motion.div
                    key={piece.id}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                        left: `${piece.x}%`,
                        top: '-10%',
                        backgroundColor: piece.color,
                    }}
                    initial={{ y: 0, opacity: 1, rotate: 0 }}
                    animate={{
                        y: 500,
                        opacity: 0,
                        rotate: piece.rotation,
                    }}
                    transition={{
                        duration: piece.duration,
                        delay: piece.delay,
                        ease: 'easeIn',
                    }}
                />
            ))}
        </div>
    );
}

export default function SecurityDemo() {
    const [vote, setVote] = useState('');
    const [result, setResult] = useState(null);
    const [showConfetti, setShowConfetti] = useState(false);

    const handleRealVote = () => {
        if (!vote.trim()) return;
        setResult({
            type: 'real',
            message: '✓ Voto enviado correctamente',
            detail: 'Tu voto ha sido registrado de forma segura en la blockchain.'
        });
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
    };

    const handlePanicVote = () => {
        if (!vote.trim()) return;
        setResult({
            type: 'panic',
            message: '✓ Voto enviado correctamente',
            detail: 'SIMULACIÓN: Se mostró un mensaje de éxito al coactor, pero se envió una alerta silenciosa a las autoridades. Tu voto real no fue registrado.',
            alert: true
        });
    };

    return (
        <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
            {/* Animated background grid */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(0, 188, 212, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 188, 212, 0.3) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }} />
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <motion.div
                        className="inline-flex items-center gap-3 mb-6"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Shield className="w-12 h-12 text-tech-cyan" />
                        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-tech-cyan to-white bg-clip-text text-transparent">
                            Demo de Seguridad
                        </h2>
                    </motion.div>
                    <p className="text-xl text-gray-300 flex items-center justify-center gap-2">
                        <Sparkles className="w-5 h-5 text-tech-cyan" />
                        La "Killer Feature": Protección contra coacción
                    </p>
                </motion.div>

                {/* Interactive demo */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative backdrop-blur-xl bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20"
                >
                    {showConfetti && <Confetti />}

                    <label className="block text-lg font-medium mb-4">
                        Simula tu voto:
                    </label>
                    <motion.input
                        type="text"
                        value={vote}
                        onChange={(e) => setVote(e.target.value)}
                        placeholder="Ej: Candidato A"
                        whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 188, 212, 0.5)' }}
                        className="w-full px-6 py-4 rounded-xl bg-gray-700/50 border-2 border-gray-600 focus:border-tech-cyan outline-none text-white text-lg mb-6 transition-all backdrop-blur-sm"
                    />

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleRealVote}
                            className="relative bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg flex items-center justify-center gap-2 overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                            <CheckCircle className="w-5 h-5 relative z-10" />
                            <span className="relative z-10">Enviar Voto Real</span>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(239, 68, 68, 0.5)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handlePanicVote}
                            className="relative bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg flex items-center justify-center gap-2 overflow-hidden group"
                        >
                            <motion.div
                                className="absolute inset-0 bg-white/20"
                                animate={{ opacity: [0, 0.3, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                            <AlertTriangle className="w-5 h-5 relative z-10" />
                            <span className="relative z-10">Enviar Voto bajo Coacción (Pánico)</span>
                        </motion.button>
                    </div>

                    {/* Result display - FIXED CONTRAST */}
                    <AnimatePresence mode="wait">
                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                className={`rounded-xl p-6 backdrop-blur-sm ${result.type === 'real'
                                        ? 'bg-green-50 border-2 border-green-400'
                                        : 'bg-yellow-50 border-2 border-yellow-400'
                                    }`}
                            >
                                <motion.p
                                    initial={{ scale: 0.9 }}
                                    animate={{ scale: 1 }}
                                    className={`text-xl font-bold mb-2 flex items-center gap-2 ${result.type === 'real' ? 'text-green-800' : 'text-yellow-900'
                                        }`}
                                >
                                    {result.type === 'real' ? (
                                        <CheckCircle className="w-6 h-6 text-green-600" />
                                    ) : (
                                        <AlertTriangle className="w-6 h-6 text-yellow-700" />
                                    )}
                                    {result.message}
                                </motion.p>
                                <p className={result.type === 'real' ? 'text-green-700' : 'text-yellow-800'}>{result.detail}</p>

                                {result.alert && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="bg-red-100 border-2 border-red-400 rounded-lg p-4 flex items-start gap-3 mt-4"
                                    >
                                        <motion.div
                                            animate={{ rotate: [0, 10, -10, 0] }}
                                            transition={{ duration: 0.5, repeat: 3 }}
                                        >
                                            <Bell className="w-6 h-6 text-red-700 flex-shrink-0 mt-1" />
                                        </motion.div>
                                        <div>
                                            <p className="font-bold text-red-800 mb-1">
                                                Alerta Silenciosa Activada
                                            </p>
                                            <p className="text-sm text-red-700">
                                                Las autoridades fueron notificadas de un posible caso de coacción.
                                                El coactor no tiene forma de saber que se activó esta alerta.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Explanation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-8 text-center text-gray-400 backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10"
                >
                    <p className="text-sm">
                        💡 Esta funcionalidad protege a los votantes en situaciones de presión o amenaza,
                        permitiendo enviar una alerta sin que el coactor lo detecte.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
