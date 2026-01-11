import type { Folder } from '@repo/types';

export interface IFolderService {
    getAll(): Promise<Folder[]>;
    getById(id: number): Promise<Folder>;
}
