import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Calculator, Sparkles } from 'lucide-react';

export default function FiscalCalculator() {
    const [elections, setElections] = useState(10);

    // Cost calculations (in millions CLP)
    const paperCostPerElection = 50000;
    const digitalInitialInvestment = 80000;
    const digitalCostPerElection = 5000;

    const paperTotalCost = elections * paperCostPerElection;
    const digitalTotalCost = digitalInitialInvestment + (elections * digitalCostPerElection);
    const savings = paperTotalCost - digitalTotalCost;

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('es-CL', {
            style: 'currency',
            currency: 'CLP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value * 1000000);
    };

    // Generate chart data points
    const chartPoints = Array.from({ length: 21 }, (_, i) => {
        const electionCount = i;
        const paperCost = electionCount * paperCostPerElection;
        const digitalCost = digitalInitialInvestment + (electionCount * digitalCostPerElection);
        return { elections: electionCount, paperCost, digitalCost };
    });

    const maxCost = Math.max(...chartPoints.map(p => p.paperCost));

    return (
        <section className="py-20 bg-gradient-to-br from-gov-blue via-gov-blue-dark to-black text-white relative overflow-hidden">
            {/* Animated background particles */}
            <div className="absolute inset-0 opacity-20">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-tech-cyan rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.2, 0.6, 0.2],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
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
                    <div className="inline-flex items-center gap-3 mb-6">
                        <Calculator className="w-12 h-12 text-tech-cyan" />
                        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-tech-cyan to-white bg-clip-text text-transparent">
                            Calculadora de Ahorro Fiscal
                        </h2>
                    </div>
                    <p className="text-xl text-white/90">
                        Visualiza el impacto económico a largo plazo
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20"
                >
                    {/* Slider */}
                    <div className="mb-12">
                        <label className="block text-lg font-medium mb-4">
                            Número de Elecciones: <span className="text-tech-cyan font-bold text-2xl">{elections}</span>
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            value={elections}
                            onChange={(e) => setElections(parseInt(e.target.value))}
                            className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer"
                            style={{
                                background: `linear-gradient(to right, #00BCD4 0%, #00BCD4 ${(elections / 20) * 100}%, rgba(255,255,255,0.2) ${(elections / 20) * 100}%, rgba(255,255,255,0.2) 100%)`
                            }}
                        />
                        <div className="flex justify-between text-sm text-white/60 mt-2">
                            <span>1 elección</span>
                            <span>20 elecciones</span>
                        </div>
                    </div>

                    {/* Animated Line Chart */}
                    <div className="mb-8 bg-white/5 rounded-2xl p-6 backdrop-blur-sm">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-tech-cyan" />
                            Proyección de Costos
                        </h3>
                        <div className="relative h-64">
                            <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                                {/* Grid lines */}
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <line
                                        key={i}
                                        x1="0"
                                        y1={i * 50}
                                        x2="400"
                                        y2={i * 50}
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="1"
                                    />
                                ))}

                                {/* Paper system line (red) */}
                                <motion.polyline
                                    points={chartPoints.map((p, i) =>
                                        `${(i / 20) * 400},${200 - (p.paperCost / maxCost) * 200}`
                                    ).join(' ')}
                                    fill="none"
                                    stroke="#ef4444"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                />

                                {/* Digital system line (green) */}
                                <motion.polyline
                                    points={chartPoints.map((p, i) =>
                                        `${(i / 20) * 400},${200 - (p.digitalCost / maxCost) * 200}`
                                    ).join(' ')}
                                    fill="none"
                                    stroke="#10b981"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
                                />

                                {/* Current selection indicator */}
                                <motion.circle
                                    cx={(elections / 20) * 400}
                                    cy={200 - (paperTotalCost / maxCost) * 200}
                                    r="6"
                                    fill="#ef4444"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: [1, 1.3, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                />
                                <motion.circle
                                    cx={(elections / 20) * 400}
                                    cy={200 - (digitalTotalCost / maxCost) * 200}
                                    r="6"
                                    fill="#10b981"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: [1, 1.3, 1] }}
                                    transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                                />
                            </svg>

                            {/* Legend */}
                            <div className="flex gap-6 justify-center mt-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-red-500 rounded-full" />
                                    <span className="text-sm">Sistema Papel</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-green-500 rounded-full" />
                                    <span className="text-sm">Sistema Digital</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cost comparison cards - FIXED CONTRAST */}
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <motion.div
                            key={`paper-${elections}`}
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            className="bg-red-50 border-2 border-red-300 rounded-xl p-6 backdrop-blur-sm"
                        >
                            <h3 className="text-lg font-semibold mb-2 text-red-800">Sistema Papel</h3>
                            <p className="text-3xl font-bold text-red-700">
                                {formatCurrency(paperTotalCost)}
                            </p>
                            <p className="text-sm text-red-600 mt-2">
                                {formatCurrency(paperCostPerElection)} × {elections} elecciones
                            </p>
                        </motion.div>

                        <motion.div
                            key={`digital-${elections}`}
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            className="bg-green-50 border-2 border-green-300 rounded-xl p-6 backdrop-blur-sm"
                        >
                            <h3 className="text-lg font-semibold mb-2 text-green-800">Sistema Digital</h3>
                            <p className="text-3xl font-bold text-green-700">
                                {formatCurrency(digitalTotalCost)}
                            </p>
                            <p className="text-sm text-green-600 mt-2">
                                Inversión inicial: {formatCurrency(digitalInitialInvestment)}
                                <br />
                                Operación: {formatCurrency(digitalCostPerElection)} × {elections}
                            </p>
                        </motion.div>
                    </div>

                    {/* Savings highlight */}
                    <motion.div
                        key={`savings-${elections}`}
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gradient-to-r from-tech-cyan to-tech-teal rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden"
                    >
                        {/* Sparkle effect */}
                        <motion.div
                            className="absolute inset-0"
                            animate={{
                                background: [
                                    'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                                    'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                                    'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                                ],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />

                        <div className="relative z-10">
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <TrendingDown className="w-10 h-10" />
                                <h3 className="text-2xl font-bold">Ahorro Total</h3>
                            </div>
                            <motion.p
                                key={savings}
                                initial={{ scale: 1.1 }}
                                animate={{ scale: 1 }}
                                className="text-5xl md:text-6xl font-bold mb-2"
                            >
                                {formatCurrency(savings)}
                            </motion.p>
                            <p className="text-lg opacity-90">
                                en {elections} {elections === 1 ? 'elección' : 'elecciones'}
                            </p>
                            {elections >= 10 && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-sm mt-4 bg-white/20 rounded-lg p-3"
                                >
                                    💡 El sistema se paga solo después de 2-3 elecciones
                                </motion.p>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
