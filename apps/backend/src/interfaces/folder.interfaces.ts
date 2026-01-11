import type { Folder } from '@repo/types';

export interface IFolderRepository {
    findAll(): Promise<Folder[]>;
    findById(id: number): Promise<Folder | null>;
    create(data: { name: string; parentId?: number | null }): Promise<Folder>;
    delete(id: number): Promise<Folder>;
}

export interface IFolderService {
    getAll(): Promise<Folder[]>;
    findById(id: number): Promise<Folder | null>;
    create(name: string, parentId?: number | null): Promise<Folder>;
    delete(id: number): Promise<Folder>;
}
