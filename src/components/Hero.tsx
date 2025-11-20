import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "$ Développeur Mobile & Full-Stack Freelance";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-terminal-green to-transparent opacity-30 scan-line" />
      </div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-8 md:p-12">
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-primary/30">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <div className="w-3 h-3 rounded-full bg-accent" />
            <div className="w-3 h-3 rounded-full bg-terminal-green" />
            <span className="ml-4 text-muted-foreground text-sm">~/freelance/portfolio</span>
          </div>
          
          {/* Typing effect */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-glow">
            {displayText}
            <span className="cursor">_</span>
          </h1>
          
          <div className="space-y-4 text-lg md:text-xl text-foreground/90 mb-8">
            <p className="flex items-start gap-2">
              <span className="text-accent">&gt;</span>
              <span>Spécialisé Flutter | iOS natif | Android natif</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-secondary">&gt;</span>
              <span>14 ans d'expérience en développement mobile</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-accent">&gt;</span>
              <span>Stack full-stack : Node.js + Supabase + Next.js + Flutter</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-secondary">&gt;</span>
              <span>Architecture : MVVM & Clean Architecture</span>
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-glow"
            >
              <span className="mr-2">&gt;</span> Me contacter
            </Button>
            <Button 
              onClick={() => scrollToSection('services')}
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary/10 text-glow-secondary"
            >
              <span className="mr-2">&gt;</span> Voir mes services
            </Button>
          </div>
        </div>
      </div>
      
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
    </section>
  );
};

export default Hero;
