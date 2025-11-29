import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import HybridSolution from './components/HybridSolution';
import SecurityDemo from './components/SecurityDemo';
import FiscalCalculator from './components/FiscalCalculator';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProblemSection />
      <HybridSolution />
      <SecurityDemo />
      <FiscalCalculator />
      <Footer />
    </div>
  );
}

export default App;
