import type { Folder } from '@repo/types';
import type { IFolderService } from '../interfaces/folder.interfaces';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class FolderServiceImpl implements IFolderService {
    async getAll(): Promise<Folder[]> {
        const response = await fetch(`${API_URL}/folders`);
        if (!response.ok) {
            throw new Error('Failed to fetch folders');
        }
        return await response.json();
    }

    async getById(id: number): Promise<Folder> {
        const response = await fetch(`${API_URL}/folders/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch folder details');
        }
        return await response.json();
    }
}

export const FolderService = new FolderServiceImpl();
