import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "JavaScript" },
        { name: "C++" },
      ],
    },
    {
      title: "Frameworks",
      skills: [
        { name: "Express.js" },
        { name: "Socket.io" },
        { name: "Sequelize" },
        { name: "Mongoose" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "GIT" },
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "Postman" },
        { name: "Docker" },
        { name: "Strapi CMS" },
        { name: "Redis" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-primary">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 rounded-lg bg-accent/50 hover:bg-accent transition-colors duration-200"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;