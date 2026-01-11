export interface File {
    id: number;
    name: string;
    folderId: number;
    size: string;
    mimeType: string;
    createdAt: string;
    updatedAt: string;
}

export interface Folder {
    id: number;
    name: string;
    parentId?: number | null;
    children?: Folder[];
    files?: File[];
}

export interface IFolderRepository {
    findAll(): Promise<Folder[]>;
    findById(id: number): Promise<Folder | null>;
    create(data: { name: string; parentId?: number | null }): Promise<Folder>;
    delete(id: number): Promise<Folder>;
}

export interface IFolderService {
    getAll(): Promise<Folder[]>;
    getById(id: number): Promise<Folder | null>;
    create(name: string, parentId?: number | null): Promise<Folder>;
    delete(id: number): Promise<Folder>;
}

export interface IFolderServiceClient {
    getAll(): Promise<Folder[]>;
    getById(id: number): Promise<Folder>;
}
