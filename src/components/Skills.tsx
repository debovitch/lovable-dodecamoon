const Skills = () => {
  const skills = {
    mobile: [
      { name: "Flutter", level: 95 },
      { name: "iOS (Swift/Obj-C)", level: 90 },
      { name: "Android (Kotlin/Java)", level: 90 },
      { name: "React Native", level: 75 },
    ],
    backend: [
      { name: "Node.js", level: 90 },
      { name: "Supabase", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "REST APIs", level: 95 },
    ],
    frontend: [
      { name: "Next.js", level: 90 },
      { name: "React", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "TypeScript", level: 85 },
    ],
    architecture: [
      { name: "MVVM", level: 95 },
      { name: "Clean Architecture", level: 90 },
      { name: "Design Patterns", level: 85 },
      { name: "Microservices", level: 80 },
    ],
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-glow flex items-center gap-3">
            <span className="text-accent">$</span> Stack Technique
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Mobile Development */}
            <div className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-6">
              <h3 className="text-xl font-semibold mb-4 text-terminal-cyan text-glow-secondary flex items-center gap-2">
                <span className="text-accent">&gt;</span> Développement Mobile
              </h3>
              <div className="space-y-4">
                {skills.mobile.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-foreground/90">{skill.name}</span>
                      <span className="text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-terminal-green to-terminal-cyan transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend Development */}
            <div className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-6">
              <h3 className="text-xl font-semibold mb-4 text-terminal-cyan text-glow-secondary flex items-center gap-2">
                <span className="text-accent">&gt;</span> Backend & Database
              </h3>
              <div className="space-y-4">
                {skills.backend.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-foreground/90">{skill.name}</span>
                      <span className="text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-terminal-green to-terminal-cyan transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend Development */}
            <div className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-6">
              <h3 className="text-xl font-semibold mb-4 text-terminal-cyan text-glow-secondary flex items-center gap-2">
                <span className="text-accent">&gt;</span> Web Frontend
              </h3>
              <div className="space-y-4">
                {skills.frontend.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-foreground/90">{skill.name}</span>
                      <span className="text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-terminal-green to-terminal-cyan transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture */}
            <div className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-6">
              <h3 className="text-xl font-semibold mb-4 text-terminal-cyan text-glow-secondary flex items-center gap-2">
                <span className="text-accent">&gt;</span> Architecture & Patterns
              </h3>
              <div className="space-y-4">
                {skills.architecture.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-foreground/90">{skill.name}</span>
                      <span className="text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-terminal-green to-terminal-cyan transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
