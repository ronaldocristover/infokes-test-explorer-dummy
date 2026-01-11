import type { Folder, IFolderServiceClient } from '@repo/types';
import { API_CONFIG, API_ENDPOINTS } from '@repo/constants';

const API_URL = import.meta.env.VITE_API_URL || API_CONFIG.DEFAULT_URL;

class FolderServiceImpl implements IFolderServiceClient {
    async getAll(): Promise<Folder[]> {
        const response = await fetch(`${API_URL}${API_ENDPOINTS.FOLDERS}`);
        if (!response.ok) {
            throw new Error('Failed to fetch folders');
        }
        return await response.json();
    }

    async getById(id: number): Promise<Folder> {
        const response = await fetch(`${API_URL}${API_ENDPOINTS.FOLDER_BY_ID(id)}`);
        if (!response.ok) {
            throw new Error('Failed to fetch folder details');
        }
        return await response.json();
    }

    async search(query: string): Promise<{ folders: Folder[]; files: any[] }> {
        const response = await fetch(`${API_URL}${API_ENDPOINTS.SEARCH}?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error('Failed to search');
        }
        return await response.json();
    }

}

export const FolderService = new FolderServiceImpl();
