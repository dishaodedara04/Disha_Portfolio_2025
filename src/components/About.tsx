import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, User, Code, Lightbulb } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Backend Developer",
      description: "Skilled in building and optimizing robust server-side applications and microservices.",
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Passionate about finding creative solutions to complex technical challenges.",
    },
    {
      icon: User,
      title: "Team Player",
      description: "Strong collaboration skills with experience in agile development environments.",
    },
  ];

  return (
    <section id="about" className="py-20 px-6 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="p-8 bg-card border-border">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">
                  Hi, I'm Disha Odedara
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  I am a passionate Software Developer with a strong foundation
                  in Computer Engineering (CGPA: 8.19) from Charusat University.
                  I have hands-on experience in backend 
                  development, specializing in Node.js, Express, Strapi CMS, and
                  cloud technologies. I thrive on building scalable, secure, and
                  user-centric applications, and I am always eager to learn and
                  contribute to impactful projects.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Education:
                  <br />
                  <b>
                    Chandubhai S. Patel Institute Of Technology, Charusat
                    University
                  </b>{" "}
                  (2021-2025)
                  <br />
                  Bachelor of Technology in Computer Engineering (CGPA: 8.19)
                  <br />
                  <b>Royal Science School, Rajkot</b> (2019-2021)
                  <br />
                  Higher Secondary Education (94.66%)
                </p>
                <a
                  href="/resume.pdf"
                  download="Disha_Odedara_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 mt-6"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </Button>
                </a>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <highlight.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {highlight.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;