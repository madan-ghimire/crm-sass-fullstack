import { randomUUID } from "crypto";
import { prisma } from "./src/lib/prisma.js";
async function main() {
    const user = await prisma.user.create({
        data: {
            id: randomUUID(),
            username: "nonadmin",
            email: "nonadmin@email.com",
            firstName: "fname",
            lastName: "lname",
            organization: {
                create: {
                    name: "Test org",
                },
            },
        },
    });
    console.log("Created user:", user);
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit();
});
