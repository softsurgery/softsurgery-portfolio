import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import {
  ChevronRight,
  Code,
  Coffee,
  Github,
  Linkedin,
  Mail,
  X,
  Zap,
} from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { useDataStore } from "@/hooks/content/useDataStore";
import { format } from "date-fns";
import { Certification, Core, Education, Experience } from "@/types";
import { AvatarGroup } from "../ui/avatar-group";
import { TwitterLogoIcon } from "@radix-ui/react-icons";

interface HomeProps {
  className?: string;
}

export const Home = ({ className }: HomeProps) => {
  const { dataStore: core, isFetchDataStorePending: isCorePending } =
    useDataStore<Core>("core");
  const {
    dataStore: experience,
    isFetchDataStorePending: isExperiencePending,
  } = useDataStore<Experience[]>("experience");
  const { dataStore: education, isFetchDataStorePending: isEducationPending } =
    useDataStore<Education[]>("education");
  const {
    dataStore: certifications,
    isFetchDataStorePending: isCertificationsPending,
  } = useDataStore<Certification[]>("certifications");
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

  const [expandedJobs, setExpandedJobs] = React.useState<number[]>([]);

  const toggleJob = (index: number) => {
    setExpandedJobs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  if (
    isCorePending ||
    isExperiencePending ||
    isEducationPending ||
    isCertificationsPending
  ) {
    return <div>Loading...</div>;
  }
  return (
    <div className={cn("space-y-8", className)}>
      <div className="text-center space-y-4">
        <AvatarGroup
          className="flex justify-center p-4"
          size={200}
          overlap={50}
          avatars={core?.avatars.map((src) => ({ src }))}
        />
        <h1 className="text-md sm:text-2xl font-bold text-primary glow-text">
          {displayText}
          <span className="cursor-blink">|</span>
        </h1>
        <p
          className="text-sm sm:text-xl"
          dangerouslySetInnerHTML={{ __html: core?.identifier }}
        ></p>
        <p
          className="text-sm sm:text-xl text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: core?.position }}
        ></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 w-full lg:w-fit mx-auto">
        <Button
          variant="outline"
          size="sm"
          className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent"
          onClick={() => window.open(core.socials.github, "_blank")}
        >
          <Github size={16} className="mr-2" />
          GitHub
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black bg-transparent"
          onClick={() => window.open(core.socials.linkedin, "_blank")}
        >
          <Linkedin size={16} className="mr-2" />
          LinkedIn
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-cyan-600 text-cyan-400 hover:bg-cyan-400 hover:text-black bg-transparent"
          onClick={() => window.open(core.socials.twitter, "_blank")}
        >
          <TwitterLogoIcon className="mr-2" /> Twitter
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-red-400 text-red-400 hover:bg-red-400 hover:text-black bg-transparent"
          onClick={() => window.open(`mailto:${core.socials.mail}`, "_self")}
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
          <p className="text-3xl font-bold text-purple-400">
            {core.summary.projectsCount}
          </p>
          <p className="text-sm">Completed projects</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-green-400" size={24} />
            <h3 className="text-lg font-semibold text-green-400">Experience</h3>
          </div>
          <p className="text-3xl font-bold text-green-400">
            {core.summary.experienceCount}
          </p>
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

        {/** Track expanded jobs in state */}
        {(() => {
          return (
            <div className="space-y-6">
              {experience
                .sort(
                  (a: any, b: any) =>
                    new Date(b.start).getTime() - new Date(a.start).getTime()
                ) // Latest first
                .map((job: any, index: number) => {
                  const isExpanded = expandedJobs.includes(index);

                  const displayedDescription = isExpanded
                    ? job.description
                    : job.description.slice(0, 2);

                  return (
                    <Card key={index} className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-green-400">
                            {job.position}
                          </h3>
                          <p className="text-lg text-orange-400 font-medium">
                            {job.company}
                          </p>
                          <p className="text-sm">{job.location}</p>
                        </div>
                        <Badge
                          variant="outline"
                          className="border-blue-400 text-blue-400 mt-2 md:mt-0 w-fit"
                        >
                          {`${format(
                            job.start ? new Date(job.start) : new Date(),
                            "MMM yyyy"
                          )} - ${
                            job.end
                              ? format(new Date(job.end), "MMM yyyy")
                              : "Present"
                          }`}
                        </Badge>
                      </div>
                      <ul className="space-y-2 mb-3">
                        {displayedDescription.map(
                          (achievement: any, i: number) => (
                            <li
                              key={i}
                              className="text-sm flex items-start gap-2"
                            >
                              <span className="text-green-400 mt-1">•</span>
                              {achievement}
                            </li>
                          )
                        )}
                      </ul>
                      {job.description.length > 2 && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="hover:bg-green-400 hover:text-black"
                          onClick={() => toggleJob(index)}
                        >
                          {isExpanded ? "Show Less" : "Show More"}
                        </Button>
                      )}
                    </Card>
                  );
                })}
            </div>
          );
        })()}
      </div>

      {/* Education Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./education --list
        </h2>
        <div className="space-y-6">
          {education.map((edu: any, index: number) => (
            <Card key={index} className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-green-400">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-orange-400 font-medium">
                    {edu.institution}
                  </p>
                  <p className="text-sm">{edu.location}</p>
                  {edu.description && (
                    <p className="text-blue-400 text-sm mt-1">
                      {edu.description}
                    </p>
                  )}
                </div>
                <Badge
                  variant="outline"
                  className="border-blue-400 text-blue-400 mt-2 md:mt-0 w-fit"
                >
                  {`${format(
                    edu.start ? new Date(edu.start) : new Date(),
                    "MMM yyyy"
                  )} - ${
                    edu.end ? format(new Date(edu.end), "MMM yyyy") : "Present"
                  }`}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {edu.skills.map((course: any, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs">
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
          {certifications.map((cert: any, index: number) => (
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
                      : "border-gray-400"
                  } text-xs`}
                >
                  {cert.status}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs">Issued: {cert.date}</p>
                <p className="text-xs font-mono">ID: {cert.credentialId}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-4">
          Ready to collaborate?
        </h2>
        <p className="mb-6">Let&apos;s build something amazing together</p>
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
