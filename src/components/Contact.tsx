import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Twitter, Mail, MessageCircle, Coffee } from "lucide-react";

const Contact = () => {
  const socialLinks = [
    {
      platform: "GitHub",
      username: "dishaodedara04",
      href: "https://github.com/dishaodedara04",
      icon: Github,
    },
    {
      platform: "LinkedIn",
      username: "dishaodedara47",
      href: "https://linkedin.com/in/dishaodedara47/",
      icon: Linkedin,
    },
    {
      platform: "Email",
      username: "dishaodedara07@gmail.com",
      href: "mailto:dishaodedara07@gmail.com",
      icon: Mail,
    },
    {
      platform: "Phone",
      username: "+91 9106709093",
      href: "tel:+919106709093",
      icon: MessageCircle,
    },
  ];

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-16">Get in Touch</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {socialLinks.map((social, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <social.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {social.platform}
                  </h3>
                  <p className="text-muted-foreground text-sm">{social.username}</p>
                </div>
              </a>
            </Card>
          ))}
        </div>
        
        <div className="text-center space-y-6">
          <Card className="p-8 bg-card border-border">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">
                Let's Connect!
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Feel free to reach out for collaboration, networking, or just to say hello.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3"
                asChild
              >
                <a href="mailto:dishaodedara07@gmail.com">
                  Email Me
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;