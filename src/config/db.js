import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ['warn', 'error', 'query'] : ['error']
});

const connectDB = async () => {
    try {
        prisma.$connect();
        console.log(`Connected to DB via Prisma`);
    } catch(error) {
        console.error(`Connection to DB failed: ${error.message}`);
        process.exit(1);
    }
}

const disconnectDB = async() => {
    prisma.$disconnect();
};

export { prisma, connectDB, disconnectDB };

