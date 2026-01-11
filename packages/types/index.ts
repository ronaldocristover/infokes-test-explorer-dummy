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
