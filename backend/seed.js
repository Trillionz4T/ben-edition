import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";

const prisma = new PrismaClient();

const data = JSON.parse(readFileSync("./data/Residency.json", "utf-8"));

async function main() {
  await prisma.user.upsert({
    where: { email: "tehillahwebdev@gmail.com" },
    update: {},
    create: { email: "tehillahwebdev@gmail.com", name: "Tehillah" },
  });

  for (const property of data) {
    await prisma.residency.create({
      data: {
        title: property.title,
        description: property.description,
        price: property.price,
        address: property.address,
        city: property.city,
        country: property.country,
        image: property.image,
        images: [property.image],
        facilities: property.facilities,
        userEmail: "tehillahwebdev@gmail.com",
      },
    });
  }
  console.log("Seeded successfully!");
}

main().catch(console.error).finally(() => prisma.$disconnect());