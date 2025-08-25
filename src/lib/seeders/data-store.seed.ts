import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const start = new Date();
  console.log("Seeding Data Store...");

  await prisma.dataStoreEntity.createMany({
    data: [
      {
        id: "core",
        name: "core",
        data: {
          identifier: "",
          position: "",
          socials: {
            github: "",
            linkedin: "",
            mail: "",
          },
          summary: {
            projectsCount: "",
            experienceCount: "",
          },
        },
      },
      {
        id: "experience",
        name: "experience",
        data: [
          {
            position: "",
            type: "",
            company: "",
            location: "",
            start: new Date(),
            end: null,
            description: [""],
          },
        ],
      },
      {
        id: "education",
        name: "education",
        data: [
          {
            institution: "",
            degree: "",
            location: "",
            start: new Date(),
            end: null,
            description: "",
            skills: [""],
          },
        ],
      },
      {
        id: "certifications",
        name: "certifications",
        data: [
          {
            name: "",
            issuer: "",
            date: "",
            credentialId: "",
            status: "",
          },
        ],
      },
    ],
    skipDuplicates: true,
  });
  const end = new Date();
  console.log(`Seeding completed: ${end.getTime() - start.getTime()}ms`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
