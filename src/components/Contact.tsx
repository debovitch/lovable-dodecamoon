import { Mail, MapPin, Code2 } from "lucide-react";
import { Button } from "./ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-glow flex items-center gap-3">
            <span className="text-accent">$</span> Contact
          </h2>

          <div className="terminal-glow bg-card/30 backdrop-blur-sm border border-primary/30 rounded p-8">
            <div className="mb-8">
              <p className="text-lg text-foreground/90 mb-6">
                <span className="text-secondary">&gt;</span> Vous avez un projet
                mobile ou full-stack ? Discutons-en !
              </p>
              <p className="text-foreground/80">
                <span className="text-accent">&gt;</span> Je suis disponible
                pour des missions en freelance, que ce soit pour du
                développement mobile natif ou cross-platform, ou pour des
                projets full-stack complets.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded border border-primary/20">
                <Mail className="w-5 h-5 text-terminal-cyan" />
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <a
                    href="mailto:thierry.duchassin@gmail.com"
                    className="text-foreground hover:text-terminal-cyan transition-colors"
                  >
                    contact@dodecamoon.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded border border-primary/20">
                <MapPin className="w-5 h-5 text-terminal-cyan" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    Localisation
                  </div>
                  <span className="text-foreground">
                    France - Disponible à distance
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded border border-primary/20">
                <Code2 className="w-5 h-5 text-terminal-cyan" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    Disponibilité
                  </div>
                  <span className="text-foreground">
                    Ouvert aux nouvelles missions
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-glow"
                onClick={() =>
                  (window.location.href = "mailto:thierry.duchassin@gmail.com")
                }
              >
                <Mail className="w-4 h-4 mr-2" />
                M'envoyer un email
              </Button>
              <Button
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary/10 text-glow-secondary"
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/company/dodecamoon",
                    "_blank"
                  )
                }
              >
                <span className="mr-2">&gt;</span> LinkedIn
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10 text-glow-accent"
                onClick={() =>
                  window.open("https://github.com/debovitch", "_blank")
                }
              >
                <span className="mr-2">&gt;</span> GitHub
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center text-muted-foreground">
        <p className="flex items-center justify-center gap-2">
          <span className="text-accent">&gt;</span>
          <span>© 2025 - Dodecamoon</span>
        </p>
      </div>
    </section>
  );
};

export default Contact;
