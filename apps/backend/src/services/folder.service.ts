import { IFolderRepository, IFolderService } from '../interfaces/folder.interfaces';
import type { Folder } from '@repo/types';

export class FolderService implements IFolderService {
    constructor(private folderRepository: IFolderRepository) { }

    async getAll(): Promise<Folder[]> {
        return this.folderRepository.findAll();
    }

    async getById(id: number): Promise<Folder | null> {
        return this.folderRepository.findById(id);
    }

    async create(name: string, parentId?: number | null): Promise<Folder> {
        return this.folderRepository.create({ name, parentId });
    }

    async delete(id: number): Promise<Folder> {
        return this.folderRepository.delete(id);
    }
}
