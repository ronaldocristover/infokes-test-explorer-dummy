import { prisma } from '../db';
import { IFolderRepository } from '../interfaces/folder.interfaces';
import type { Folder } from '@repo/types';

export class FolderRepository implements IFolderRepository {
    async findAll(): Promise<Folder[]> {
        const allFolders = await prisma.folder.findMany();

        const folderMap = new Map(allFolders.map(f => [f.id, { ...f, children: [] as any[] }]));

        for (const folder of allFolders) {
            if (folder.parentId !== null) {
                const parent = folderMap.get(folder.parentId);
                if (parent) {
                    const folderWithChildren = folderMap.get(folder.id)!;
                    parent.children.push(folderWithChildren);
                }
            }
        }

        return Array.from(folderMap.values()) as Folder[];
    }

    async findById(id: number): Promise<Folder | null> {
        const folder = await prisma.folder.findUnique({
            where: { id },
            include: {
                children: true,
                parent: true,
                files: true
            }
        });

        if (!folder) return null;

        if (folder.files) {
            return {
                ...folder,
                files: folder.files.map(file => ({
                    ...file,
                    size: file.size.toString()
                }))
            } as any; // Type assertion due to Prisma/Interface mismatch if strictly checked
        }

        return folder as any;
    }

    async create(data: { name: string; parentId?: number | null }): Promise<Folder> {
        const result = await prisma.folder.create({
            data
        });
        return result as any;
    }

    async delete(id: number): Promise<Folder> {
        const result = await prisma.folder.delete({
            where: { id }
        });
        return result as any;
    }
}
