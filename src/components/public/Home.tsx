import React from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "../ui/button";
import {
  ChevronRight,
  Code,
  Coffee,
  Github,
  Linkedin,
  Mail,
  Zap,
} from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface HomeProps {
  className?: string;
}

const workExperience = [
  {
    company: "TechCorp Solutions",
    role: "Senior Full Stack Developer",
    duration: "2022 - Present",
    location: "San Francisco, CA",
    achievements: [
      "Led development of microservices architecture serving 1M+ users",
      "Reduced application load time by 40% through optimization",
      "Mentored 5 junior developers and established coding standards",
    ],
  },
  {
    company: "StartupXYZ",
    role: "Frontend Developer",
    duration: "2020 - 2022",
    location: "Remote",
    achievements: [
      "Built responsive web applications using React and TypeScript",
      "Collaborated with design team to implement pixel-perfect UIs",
      "Integrated third-party APIs and payment systems",
    ],
  },
  {
    company: "Digital Agency Pro",
    role: "Junior Developer",
    duration: "2019 - 2020",
    location: "New York, NY",
    achievements: [
      "Developed custom WordPress themes and plugins",
      "Maintained and updated client websites",
      "Learned modern JavaScript frameworks and best practices",
    ],
  },
];

const education = [
  {
    institution: "University of Technology",
    degree: "Bachelor of Science in Computer Science",
    year: "2015 - 2019",
    location: "Boston, MA",
    details: "Graduated Magna Cum Laude • GPA: 3.8/4.0",
    coursework: [
      "Data Structures",
      "Algorithms",
      "Software Engineering",
      "Database Systems",
    ],
  },
  {
    institution: "Code Academy Bootcamp",
    degree: "Full Stack Web Development Certificate",
    year: "2019",
    location: "Online",
    details: "Intensive 6-month program",
    coursework: ["React", "Node.js", "MongoDB", "Express.js"],
  },
];

const certifications = [
  {
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-SAA-2023-001234",
    status: "Active",
  },
  {
    name: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2022",
    credentialId: "GCP-PD-2022-567890",
    status: "Active",
  },
  {
    name: "Meta React Developer Certificate",
    issuer: "Meta",
    date: "2021",
    credentialId: "META-RD-2021-112233",
    status: "Active",
  },
  {
    name: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2020",
    credentialId: "MDB-DEV-2020-445566",
    status: "Active",
  },
];

export const Home = ({ className }: HomeProps) => {
  const [displayText, setDisplayText] = React.useState("");

  const fullText = "Welcome to my digital realm...";

  React.useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn("space-y-8", className)}>
      <Avatar className="w-32 h-32 rounded-full mx-auto">
        <AvatarImage src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <div className="text-center space-y-4">
        <p className="text-2xl">
          Hey there, I&apos;m Shady, the suitable man for your next project.
        </p>
        <h1 className="text-4xl font-bold text-primary glow-text">
          {displayText}
          <span className="cursor-blink">|</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          &gt; Full Stack Developer | Code Architect | Digital Craftsman
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <Button
          variant="outline"
          size="sm"
          className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent"
        >
          <Github size={16} className="mr-2" />
          GitHub
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent"
        >
          <Linkedin size={16} className="mr-2" />
          LinkedIn
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black bg-transparent"
        >
          <Mail size={16} className="mr-2" />
          Contact
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Code className="text-purple-400" size={24} />
            <h3 className="text-lg font-semibold text-purple-400">Projects</h3>
          </div>
          <p className="text-3xl font-bold text-purple-400">25+</p>
          <p className="text-sm">Completed projects</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-green-400" size={24} />
            <h3 className="text-lg font-semibold text-green-400">Experience</h3>
          </div>
          <p className="text-3xl font-bold text-green-400">5+</p>
          <p className="text-sm">Years coding</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Coffee className="text-blue-400" size={24} />
            <h3 className="text-lg font-semibold text-blue-400">Coffee</h3>
          </div>
          <p className="text-3xl font-bold text-blue-400">∞</p>
          <p className="text-sm">Cups consumed</p>
        </Card>
      </div>

      {/* Work Experience Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./experience --show
        </h2>
        <div className="space-y-6">
          {workExperience.map((job, index) => (
            <Card key={index} className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-green-400">
                    {job.role}
                  </h3>
                  <p className="text-lg text-orange-400 font-medium">
                    {job.company}
                  </p>
                  <p className="text-gray-400 text-sm">{job.location}</p>
                </div>
                <Badge
                  variant="outline"
                  className="border-blue-400 text-blue-400 mt-2 md:mt-0"
                >
                  {job.duration}
                </Badge>
              </div>
              <ul className="space-y-2">
                {job.achievements.map((achievement, i) => (
                  <li
                    key={i}
                    className="text-gray-300 text-sm flex items-start gap-2"
                  >
                    <span className="text-green-400 mt-1">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./education --list
        </h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-green-400">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-orange-400 font-medium">
                    {edu.institution}
                  </p>
                  <p className="text-gray-400 text-sm">{edu.location}</p>
                  {edu.details && (
                    <p className="text-blue-400 text-sm mt-1">{edu.details}</p>
                  )}
                </div>
                <Badge
                  variant="outline"
                  className="border-blue-400 text-blue-400 mt-2 md:mt-0"
                >
                  {edu.year}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((course, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="border-gray-600 text-gray-300 text-xs"
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Licenses & Certifications Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./certifications --verify
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="p-6 hover:border-green-400 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-green-400 mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-orange-400 font-medium text-sm">
                    {cert.issuer}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`${
                    cert.status === "Active"
                      ? "border-green-400 text-green-400"
                      : "border-gray-400 text-gray-400"
                  } text-xs`}
                >
                  {cert.status}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 text-xs">Issued: {cert.date}</p>
                <p className="text-gray-500 text-xs font-mono">
                  ID: {cert.credentialId}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-4">
          Ready to collaborate?
        </h2>
        <p className="text-gray-300 mb-6">
          Let&apos;s build something amazing together
        </p>
        <div className="flex justify-center gap-4">
          <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
            View My Work
            <ChevronRight size={16} className="ml-2" />
          </Button>
          <Button
            variant="outline"
            className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent"
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </div>
  );
};
