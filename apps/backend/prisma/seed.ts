import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { faker } from '@faker-js/faker';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// Set faker seed for reproducibility
faker.seed(123);

async function main() {
    console.log('🌱 Starting database seeding...');

    await prisma.folder.deleteMany();
    console.log('✅ Cleared existing folders');

    const parentFolders = [];
    for (let i = 0; i < 10; i++) {
        const parent = await prisma.folder.create({
            data: {
                name: faker.company.buzzNoun(),
            },
        });
        parentFolders.push(parent);
    }
    console.log(`✅ Created ${parentFolders.length} parent folders`);

    let level2Count = 0;
    const level2Folders = [];

    for (const parent of parentFolders) {
        const childCount = faker.number.int({ min: 3, max: 8 });

        for (let i = 0; i < childCount; i++) {
            const child = await prisma.folder.create({
                data: {
                    name: faker.hacker.noun(),
                    parentId: parent.id,
                },
            });
            level2Folders.push(child);
            level2Count++;
        }
    }
    console.log(`✅ Created ${level2Count} level 2 subfolders`);

    let level3Count = 0;
    for (const level2Folder of level2Folders) {
        const childCount = faker.number.int({ min: 2, max: 5 });

        for (let i = 0; i < childCount; i++) {
            await prisma.folder.create({
                data: {
                    name: faker.hacker.verb(),
                    parentId: level2Folder.id,
                },
            });
            level3Count++;
        }
    }
    console.log(`✅ Created ${level3Count} level 3 subfolders`);

    const allFolders = await prisma.folder.findMany();
    console.log(`📁 Found ${allFolders.length} folders for file creation`);

    let totalFiles = 0;
    const mimeTypes = [
        'image/jpeg',
        'image/png',
        'image/gif',
        'application/pdf',
        'text/plain',
        'application/msword',
        'application/vnd.ms-excel',
        'video/mp4',
        'audio/mpeg',
        'application/zip',
    ];

    for (const folder of allFolders) {
        const fileCount = faker.number.int({ min: 0, max: 10 });

        for (let i = 0; i < fileCount; i++) {
            await prisma.file.create({
                data: {
                    name: faker.system.fileName(),
                    folderId: folder.id,
                    size: BigInt(faker.number.int({ min: 1024, max: 104857600 })),
                    mimeType: faker.helpers.arrayElement(mimeTypes),
                },
            });
            totalFiles++;
        }
    }
    console.log(`✅ Created ${totalFiles} files across all folders`);

    const totalFolders = await prisma.folder.count();
    console.log(`\n🎉 Seeding completed!`);
    console.log(`   Folders: ${totalFolders} total`);
    console.log(`   - 10 parent folders`);
    console.log(`   - ${level2Count} level 2 subfolders`);
    console.log(`   - ${level3Count} level 3 subfolders`);
    console.log(`   Files: ${totalFiles} total`);
}

main()
    .catch((e) => {
        console.error('❌ Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
