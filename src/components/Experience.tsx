import { Card } from "@/components/ui/card";

const Experience = () => {
  const experiences = [
    {
      period: "Jan 2025 – Present",
      title: "Associate Web Developer",
      company: "KrishaWeb",
      location: "Ahmedabad, Gujarat",
      description: [
        "Developed a secure and scalable user authentication system using Node.js and Express.js.",
        "Designed a storage microservice leveraging Microsoft Azure Blob Storage, optimizing deployment workflows.",
        "Contributed to the backend architecture of a microservices-based system ensuring modular and scalable service communication.",
        "Designed and implemented a CMS middleware microservice that optimized data exchange and reduced coupling between Strapi CMS APIs and frontend applications.",
        "Ensured clean, modular code and maintained efficient data flow between distributed services.",
        "Collaborated with the team to design, develop, and optimize microservice-based backend modules, ensuring scalability, reliability, and seamless service integration.",
      ],
    },
    {
      period: "April 2024 – June 2024",
      title: "Software Development Engineer- Intern",
      company: "Brainy-Beams",
      location: "Ahmedabad, Gujarat",
      description: [
        "Collaborated on a full-stack E-commerce application, taking ownership of the backend development.",
        "Implemented robust APIs for user management, order processing, and inventory handling.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-8 bg-card border-border hover:border-primary/50 transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {exp.period}
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="text-muted-foreground leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;