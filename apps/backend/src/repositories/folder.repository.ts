import { prisma, prismaRead } from '../db';
import { IFolderRepository } from '@repo/types';
import type { Folder } from '@repo/types';
import { redis, CACHE_KEYS, CACHE_TTL } from '../cache';

export class FolderRepository implements IFolderRepository {
    async findAll(): Promise<Folder[]> {
        const cacheKey = CACHE_KEYS.ALL_FOLDERS;

        try {
            const cached = await redis.get(cacheKey);
            if (cached) {
                return JSON.parse(cached);
            }
        } catch (error) {
        }

        const allFolders = await prismaRead.folder.findMany({
            select: {
                id: true,
                name: true,
                parentId: true
            }
        });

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

        const result = Array.from(folderMap.values()) as Folder[];

        try {
            await redis.set(cacheKey, JSON.stringify(result), 'EX', CACHE_TTL.MEDIUM);
        } catch (error) {
        }

        return result;
    }

    async findById(id: number): Promise<Folder | null> {
        const cacheKey = CACHE_KEYS.FOLDER(id);

        try {
            const cached = await redis.get(cacheKey);
            if (cached) {
                return JSON.parse(cached);
            }
        } catch (error) {
        }

        const folder = await prismaRead.folder.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                parentId: true,
                children: {
                    select: {
                        id: true,
                        name: true,
                        parentId: true
                    }
                },
                parent: {
                    select: {
                        id: true,
                        name: true,
                        parentId: true
                    }
                },
                files: {
                    select: {
                        id: true,
                        name: true,
                        folderId: true,
                        size: true,
                        mimeType: true
                    }
                }
            }
        });

        if (!folder) return null;

        let result: any;
        if (folder.files) {
            result = {
                ...folder,
                files: folder.files.map(file => ({
                    ...file,
                    size: file.size.toString()
                }))
            };
        } else {
            result = folder;
        }

        try {
            await redis.set(cacheKey, JSON.stringify(result), 'EX', CACHE_TTL.MEDIUM);
        } catch (error) {
        }

        return result;
    }

    async create(data: { name: string; parentId?: number | null }): Promise<Folder> {
        const result = await prisma.folder.create({
            data
        });

        try {
            await this.invalidateFolderCache(data.parentId || null);
        } catch (error) {
        }

        return result as any;
    }

    async delete(id: number): Promise<Folder> {
        const folder = await prisma.folder.findUnique({
            where: { id },
            select: { parentId: true }
        });

        const result = await prisma.folder.delete({
            where: { id }
        });

        try {
            await this.invalidateFolderCache(folder?.parentId || null);
            await redis.del(CACHE_KEYS.FOLDER(id));
        } catch (error) {
        }

        return result as any;
    }

    private async invalidateFolderCache(parentId: number | null): Promise<void> {
        await redis.del(CACHE_KEYS.ALL_FOLDERS);

        if (parentId !== null) {
            await redis.del(CACHE_KEYS.FOLDER(parentId));
            await redis.del(CACHE_KEYS.FOLDER_CHILDREN(parentId));
        }
    }

}
