const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-glow flex items-center gap-3">
            <span className="text-accent">$</span> À propos
          </h2>
          
          <div className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-6 md:p-8 space-y-6">
            <div className="space-y-4 text-foreground/90">
              <p className="flex items-start gap-2">
                <span className="text-secondary mt-1">&gt;</span>
                <span>Développeur passionné avec <span className="text-terminal-cyan font-semibold">14 ans d'expérience</span> dans le développement mobile et full-stack.</span>
              </p>
              
              <p className="flex items-start gap-2">
                <span className="text-accent mt-1">&gt;</span>
                <span>Spécialisé en <span className="text-terminal-cyan font-semibold">Flutter</span>, je maîtrise également le développement natif iOS (Objective-C, Swift) et Android (Java, Kotlin).</span>
              </p>
              
              <p className="flex items-start gap-2">
                <span className="text-secondary mt-1">&gt;</span>
                <span>Pour les projets full-stack, ma stack favorite combine <span className="text-terminal-cyan font-semibold">Node.js</span> pour le backend, <span className="text-terminal-cyan font-semibold">Supabase</span> pour la base de données, <span className="text-terminal-cyan font-semibold">Next.js + React + Tailwind CSS</span> pour le web, et <span className="text-terminal-cyan font-semibold">Flutter</span> pour les applications mobiles.</span>
              </p>
              
              <p className="flex items-start gap-2">
                <span className="text-accent mt-1">&gt;</span>
                <span>En matière d'architecture, je privilégie le pattern <span className="text-terminal-cyan font-semibold">MVVM</span> pour sa clarté et sa maintenabilité. Pour les projets plus complexes, j'implémente une <span className="text-terminal-cyan font-semibold">Clean Architecture</span>.</span>
              </p>
              
              <p className="flex items-start gap-2">
                <span className="text-secondary mt-1">&gt;</span>
                <span>Mon approche se concentre sur la qualité du code, les bonnes pratiques et la satisfaction client.</span>
              </p>
            </div>
            
            <div className="pt-6 border-t border-primary/30">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-accent text-glow-accent">14+</div>
                  <div className="text-sm text-muted-foreground mt-1">Années d'expérience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-terminal-cyan text-glow-secondary">100+</div>
                  <div className="text-sm text-muted-foreground mt-1">Projets réalisés</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent text-glow-accent">10+</div>
                  <div className="text-sm text-muted-foreground mt-1">Technologies</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-terminal-cyan text-glow-secondary">24/7</div>
                  <div className="text-sm text-muted-foreground mt-1">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
