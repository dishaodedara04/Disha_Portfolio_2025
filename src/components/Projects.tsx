import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Lock } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "MyDiary: A MERN Stack Memory Application",
      status: "Public",
      description:
        "Developed a personal memory management platform using MongoDB, Express.js, React, and Node.js (MERN). Implemented JWT-based authentication, CRUD operations, and AWS S3 integration for image uploads with secure file handling and optimized delivery through signed URLs.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "AWS S3",
        "Mongoose",
      ],
      githubUrl: "https://github.com/dishaodedara04/MyDiary",
      liveUrl: "#",
      isPrivate: false,
    },
    {
      title: "Food Application",
      status: "Public",
      description:
        "Built a dynamic food ordering application where users can browse menus, add items to the cart, and mark favorite dishes for quick reordering. Implemented user authentication, cart management, and menu browsing using Node.js, Express.js, MongoDB, and EJS templates with a responsive Bootstrap UI.",
      technologies: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap"],
      githubUrl: "https://github.com/dishaodedara04/Food-Application",
      liveUrl: "#",
      isPrivate: false,
    },
    {
      title: "Cafe Management System",
      status: "Public",
      description:
        "Engineered a complete backend system for café operations with user authentication, role-based access control, and admin approval workflows. Implemented features for product and category management, billing, and efficient admin data operations using Sequelize ORM.",
      technologies: ["Node.js", "Express.js", "Sequelize"],
      githubUrl: "https://github.com/dishaodedara04/Cafe-Management-System",
      liveUrl: "#",
      isPrivate: false,
    },
    {
      title: "Real-Time Chat Application",
      status: "Public",
      description:
        "Developed a real-time chat application supporting one-on-one messaging and user search. Integrated Socket.io for instant message delivery, MongoDB for user and session data, and built a responsive frontend with HTML, CSS, and Bootstrap for a seamless chat experience.",
      technologies: [
        "Node.js",
        "Express.js",
        "Socket.io",
        "MongoDB",
        "Bootstrap",
      ],
      githubUrl: "https://github.com/dishaodedara04/Chat-Application",
      liveUrl: "https://chat-application-dy2k.onrender.com/",
      isPrivate: false,
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16">Recent Works</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full flex-shrink-0 mt-1"></div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1">
                    {project.isPrivate && (
                      <Lock className="w-4 h-4 text-muted-foreground" />
                    )}
                    <Badge variant="outline" className="text-xs">
                      {project.status}
                    </Badge>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="flex items-center gap-2"
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </Button>
                  <Button size="sm" asChild className="flex items-center gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
