import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// const seed = async () => {
//     await prisma.user.creatE
// };

const seed = async () => {
    await prisma.user.createMany({
        data: [
            {
                name: "Alice Johnson",
                email: "alice.johnson@example.com",
                languages: ["english", "swedish"],
                age: 28,
            },
            { name: "Björn Svensson", email: "bjorn.svensson@example.com", languages: ["swedish"], age: 34 },
            {
                name: "Carlos Mendes",
                email: "carlos.mendes@example.com",
                languages: ["portoguese", "english"],
                age: 41,
            },
            {
                name: "Diana Petrova",
                email: "diana.petrova@example.com",
                languages: ["russian", "english"],
                age: 30,
            },
            { name: "Emma Brown", email: "emma.brown@example.com", languages: ["english"], age: 22 },
            { name: "Faisal Khan", email: "faisal.khan@example.com", languages: ["urdu", "english"], age: 37 },
            {
                name: "Giulia Romano",
                email: "giulia.romano@example.com",
                languages: ["italian", "english"],
                age: 26,
            },
            { name: "Hana Kim", email: "hana.kim@example.com", languages: ["korean", "english"], age: 29 },
            { name: "Ivan Novak", email: "ivan.novak@example.com", languages: ["czech", "english"], age: 45 },
            {
                name: "Jonas Müller",
                email: "jonas.muller@example.com",
                languages: ["german", "english"],
                age: 32,
            },
        ],
    });
};

seed()
    .catch((e) => {
        console.error(e);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
