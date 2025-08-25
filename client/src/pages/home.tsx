import { useState, useEffect } from "react";
import { Calculator, TrendingUp, Database, Lightbulb } from "lucide-react";
import TradingCalculator from "@/components/trading-calculator";
import FruitDatabase from "@/components/fruit-database";
import MarketTrends from "@/components/market-trends";

export default function Home() {
  const [particles, setParticles] = useState<Array<{ id: number; left: string; delay: string }>>([]);

  useEffect(() => {
    // Generate particles for background animation
    const particleArray = Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: `${(i + 1) * 10}%`,
      delay: `${i * 0.5}s`,
    }));
    setParticles(particleArray);
  }, []);

  return (
    <div className="bg-gaming-dark text-white font-gaming min-h-screen overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle animate-particle"
            style={{
              left: particle.left,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 glass-morphism border-b border-white/10" data-testid="header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3" data-testid="logo">
              <div className="w-10 h-10 bg-gradient-to-br from-gaming-blue to-gaming-purple rounded-lg flex items-center justify-center animate-glow">
                <Calculator className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gaming-blue to-gaming-purple bg-clip-text text-transparent">
                  Blox Fruits Calculator
                </h1>
                <p className="text-xs text-gray-400">Modern Trading Tool</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <nav className="flex space-x-6" data-testid="navigation">
                <a href="#calculator" className="text-gray-300 hover:text-gaming-blue transition-colors" data-testid="nav-calculator">
                  Calculator
                </a>
                <a href="#values" className="text-gray-300 hover:text-gaming-blue transition-colors" data-testid="nav-values">
                  Values
                </a>
                <a href="#trends" className="text-gray-300 hover:text-gaming-blue transition-colors" data-testid="nav-trends">
                  Trends
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12" data-testid="hero-section">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gaming-blue via-gaming-purple to-gaming-gold bg-clip-text text-transparent animate-float">
            Ultimate Trading Calculator
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-6">
            Calculate fair trades with our comprehensive database of 41 Blox Fruits. Updated daily with real market values.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="glass-morphism px-4 py-2 rounded-lg" data-testid="feature-updated">
              <TrendingUp className="inline text-gaming-blue mr-2" size={16} />
              <span className="text-sm">Updated Daily</span>
            </div>
            <div className="glass-morphism px-4 py-2 rounded-lg" data-testid="feature-rule">
              <Calculator className="inline text-gaming-success mr-2" size={16} />
              <span className="text-sm">40% Trade Rule</span>
            </div>
            <div className="glass-morphism px-4 py-2 rounded-lg" data-testid="feature-mobile">
              <Database className="inline text-gaming-purple mr-2" size={16} />
              <span className="text-sm">Mobile Friendly</span>
            </div>
          </div>
        </div>

        {/* Trading Calculator Section */}
        <section id="calculator" className="mb-12" data-testid="calculator-section">
          <TradingCalculator />
        </section>

        {/* Fruit Database Section */}
        <section id="values" className="mb-12" data-testid="values-section">
          <FruitDatabase />
        </section>

        {/* Market Trends Section */}
        <section id="trends" className="mb-12" data-testid="trends-section">
          <MarketTrends />
        </section>

        {/* Trading Tips Section */}
        <section className="mb-12" data-testid="tips-section">
          <div className="glass-morphism rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Lightbulb className="text-gaming-gold mr-3" />
              Pro Trading Tips
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-lg mb-4 text-gaming-blue">Essential Rules</h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-2" data-testid="tip-1">
                    <span className="text-gaming-success mt-1">✓</span>
                    <span>Always verify the 40% difference rule before trading</span>
                  </li>
                  <li className="flex items-start space-x-2" data-testid="tip-2">
                    <span className="text-gaming-success mt-1">✓</span>
                    <span>Check multiple value sources for accuracy</span>
                  </li>
                  <li className="flex items-start space-x-2" data-testid="tip-3">
                    <span className="text-gaming-success mt-1">✓</span>
                    <span>Consider market trends before making offers</span>
                  </li>
                  <li className="flex items-start space-x-2" data-testid="tip-4">
                    <span className="text-gaming-success mt-1">✓</span>
                    <span>Maximum 5 trades per 12-hour period</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4 text-gaming-purple">Advanced Strategies</h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-2" data-testid="strategy-1">
                    <span className="text-gaming-gold mt-1">★</span>
                    <span>Focus on rising fruits for better long-term value</span>
                  </li>
                  <li className="flex items-start space-x-2" data-testid="strategy-2">
                    <span className="text-gaming-gold mt-1">★</span>
                    <span>Avoid overpriced fruits like Diamond and Love</span>
                  </li>
                  <li className="flex items-start space-x-2" data-testid="strategy-3">
                    <span className="text-gaming-gold mt-1">★</span>
                    <span>Use permanent fruits for consistent value retention</span>
                  </li>
                  <li className="flex items-start space-x-2" data-testid="strategy-4">
                    <span className="text-gaming-gold mt-1">★</span>
                    <span>Time your trades during peak player activity</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 glass-morphism border-t border-white/10 mt-16" data-testid="footer">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-gaming-blue to-gaming-purple rounded-lg flex items-center justify-center">
                  <Calculator className="text-white text-sm" />
                </div>
                <h4 className="font-bold">Blox Fruits Calculator</h4>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                The most accurate and up-to-date trading calculator for Blox Fruits. Built by traders, for traders.
              </p>
              <div className="text-xs text-gray-500" data-testid="last-updated">
                Last Updated: August 25, 2025
              </div>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#calculator" className="hover:text-gaming-blue transition-colors" data-testid="footer-calculator">Trade Calculator</a></li>
                <li><a href="#values" className="hover:text-gaming-blue transition-colors" data-testid="footer-values">Fruit Values</a></li>
                <li><a href="#trends" className="hover:text-gaming-blue transition-colors" data-testid="footer-trends">Market Trends</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://bloxfruitsvalues.com/" className="hover:text-gaming-blue transition-colors" target="_blank" rel="noopener noreferrer" data-testid="resource-bloxfruitsvalues">BloxFruitsValues.com</a></li>
                <li><a href="https://fruityblox.com/" className="hover:text-gaming-blue transition-colors" target="_blank" rel="noopener noreferrer" data-testid="resource-fruityblox">FruityBlox</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Legal</h5>
              <div className="text-xs text-gray-500">
                <p>Not affiliated with Roblox Corporation</p>
                <p>Blox Fruits is a trademark of Gamer Robot Inc.</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Blox Fruits Calculator. Built for the community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
