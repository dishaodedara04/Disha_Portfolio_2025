import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, MessageCircle } from "lucide-react";

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: MessageCircle, href: "https://t.me", label: "Telegram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="text-center space-y-8 max-w-4xl mx-auto px-6">
        <div className="space-y-4">
          <p className="text-muted-foreground text-lg">Hi there, I am</p>
          <h1 className="text-6xl md:text-8xl font-bold">
            <span className="text-foreground">Disha Odedara</span>
            <span className="text-primary">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Software Developer | MERN Stack | Node.js | Express | Strapi CMS | Cloud | Problem Solver
          </p>
        </div>

        <div className="space-y-6">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3 text-lg font-medium"
          >
            Let's Talk
          </Button>

          <div className="space-y-4">
            <p className="text-muted-foreground">Follow me here</p>
            <div className="flex justify-center gap-4">
              <a href="https://github.com/dishaodedara04" target="_blank" rel="noopener noreferrer">
                <Github className="w-6 h-6 text-primary" />
              </a>
              <a href="https://linkedin.com/in/dishaodedara47/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-6 h-6 text-primary" />
              </a>
              <a href="mailto:dishaodedara07@gmail.com" target="_blank" rel="noopener noreferrer">
                <Mail className="w-6 h-6 text-primary" />
              </a>
              <a href="tel:+919106709093" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6 text-primary" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;