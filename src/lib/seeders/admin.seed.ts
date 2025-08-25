import { PrismaClient, UserRole } from "@prisma/client";
import { hashPassword } from "../hash.lib";

const prisma = new PrismaClient();

async function main() {
  const start = new Date();
  console.log("Seeding Admin...");
  const hashedPassword = await hashPassword("admin");
  let user = await prisma.user.findFirst({
    where: {
      email: "admin@example.com",
    },
  });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: "admin@example.com",
        password: hashedPassword,
        role: UserRole.ADMIN,
      },
    });

    await prisma.userProfile.create({
      data: {
        userId: user.id,
        firstName: "",
        lastName: "",
        bio: "Admin user",
      },
    });
  }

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
