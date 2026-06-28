import { HeroSection } from '@/components/sections/HeroSection';
import { PerformanceSection } from '@/components/sections/PerformanceSection';
import { ArchitectureSection } from '@/components/sections/ArchitectureSection';
import { BenchmarkSection } from '@/components/sections/BenchmarkSection';
import { GamingSection } from '@/components/sections/GamingSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { TimelineSection } from '@/components/sections/TimelineSection';

export default function MainPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />
      
      {/* Performance Section */}
      <PerformanceSection />
      
      {/* Architecture Section */}
      <ArchitectureSection />
      
      {/* Benchmark Section */}
      <BenchmarkSection />
      
      {/* Gaming Experience Section */}
      <GamingSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* Timeline Section */}
      <TimelineSection />
      
      {/* Footer */}
      <footer className="relative z-50 bg-intel-dark-950 border-t border-intel-blue-500/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <svg viewBox="0 0 120 120" className="w-10 h-10">
                  <defs>
                    <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0071e3" />
                      <stop offset="50%" stopColor="#00d4ff" />
                      <stop offset="100%" stopColor="#00ffff" />
                    </linearGradient>
                    <filter id="footerGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <rect x="10" y="10" width="100" height="100" rx="16" fill="url(#footerLogoGradient)" filter="url(#footerGlow)" />
                  <text x="60" y="82" fontFamily="system-ui, sans-serif" fontSize="60" fontWeight="bold" fill="white" textAnchor="middle" filter="url(#footerGlow)">i</text>
                </svg>
                <span className="text-xl md:text-2xl font-bold gradient-text-intel">Intel Core i5</span>
              </div>
              <p className="text-intel-blue-300/60 text-base md:text-lg leading-relaxed max-w-md font-light">
                Powering the future of computing with revolutionary hybrid architecture, 
                AI acceleration, and unmatched performance for gamers, creators, and professionals.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-intel-neon-blue uppercase tracking-widest mb-4">Products</h4>
              <ul className="space-y-3 text-intel-blue-300/70 font-light">
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Core i5 Processors</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Core i7 Processors</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Core i9 Processors</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Core Ultra Series</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Xeon Processors</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-intel-neon-blue uppercase tracking-widest mb-4">Technologies</h4>
              <ul className="space-y-3 text-intel-blue-300/70 font-light">
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Hybrid Architecture</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Intel Thread Director</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Turbo Boost Max 3.0</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Intel Arc Graphics</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Thunderbolt 4</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Wi-Fi 7 / 6E</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-intel-neon-blue uppercase tracking-widest mb-4">Support</h4>
              <ul className="space-y-3 text-intel-blue-300/70 font-light">
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Download Center</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Specifications</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Warranty & Support</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Driver Updates</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Community Forums</li>
                <li className="hover:text-intel-neon-blue transition-colors cursor-pointer">Contact Intel</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 md:mt-16 pt-8 border-t border-intel-blue-500/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-intel-blue-300/50 text-sm font-light">
                © 2024 Intel Corporation. Intel, the Intel logo, Core, and Core Inside are trademarks 
                of Intel Corporation or its subsidiaries.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-intel-blue-300/50 hover:text-intel-neon-blue transition-colors text-sm font-light">Privacy</a>
                <a href="#" className="text-intel-blue-300/50 hover:text-intel-neon-blue transition-colors text-sm font-light">Terms of Use</a>
                <a href="#" className="text-intel-blue-300/50 hover:text-intel-neon-blue transition-colors text-sm font-light">Cookies</a>
                <a href="#" className="text-intel-blue-300/50 hover:text-intel-neon-blue transition-colors text-sm font-light">Site Map</a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom glow */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-intel-blue-500/10 to-transparent pointer-events-none" />
      </footer>
    </>
  );
}