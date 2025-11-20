import { Smartphone, Code2, Server, Layers } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Développement Mobile",
      description: "Applications mobiles natives et cross-platform avec Flutter, iOS (Swift/Obj-C) et Android (Kotlin/Java). Performances optimales et UX soignée.",
      features: [
        "Applications Flutter cross-platform",
        "Apps iOS natives (Swift, Objective-C)",
        "Apps Android natives (Kotlin, Java)",
        "Maintenance et évolutions",
      ]
    },
    {
      icon: Code2,
      title: "Développement Full-Stack",
      description: "Solutions complètes web et mobile avec Node.js, React, Next.js et bases de données relationnelles ou NoSQL.",
      features: [
        "Frontend Next.js + React + Tailwind",
        "Backend Node.js robuste",
        "Intégration Supabase/PostgreSQL",
        "APIs RESTful sécurisées",
      ]
    },
    {
      icon: Server,
      title: "Architecture Backend",
      description: "Conception et mise en place d'architectures backend scalables, sécurisées et performantes pour vos projets.",
      features: [
        "Architecture microservices",
        "APIs REST & GraphQL",
        "Authentification & sécurité",
        "Optimisation performances",
      ]
    },
    {
      icon: Layers,
      title: "Architecture Logicielle",
      description: "Mise en place d'architectures MVVM et Clean Architecture pour des projets maintenables et évolutifs.",
      features: [
        "Pattern MVVM",
        "Clean Architecture",
        "Design patterns",
        "Code reviews & refactoring",
      ]
    },
  ];

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-glow flex items-center gap-3">
            <span className="text-accent">$</span> Services
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-6 hover:border-secondary/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded border border-primary/30 group-hover:border-secondary/50 transition-colors">
                    <service.icon className="w-6 h-6 text-terminal-cyan" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-terminal-cyan text-glow-secondary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-foreground/80 text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 mt-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-foreground/90">
                      <span className="text-accent mt-1">&gt;</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
