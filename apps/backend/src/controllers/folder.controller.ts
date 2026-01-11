import { IFolderService } from '../interfaces/folder.interfaces';

export class FolderController {
    constructor(private folderService: IFolderService) { }

    getAll = async () => {
        return await this.folderService.getAll();
    }

    getById = async ({ params: { id } }: { params: { id: string } }) => {
        const folderId = parseInt(id);
        if (isNaN(folderId)) {
            throw new Error('Invalid ID');
        }
        return await this.folderService.getById(folderId);
    }

    create = async ({ body, set }: { body: { name: string; parentId?: number }, set: any }) => {
        const folder = await this.folderService.create(body.name, body.parentId);
        set.status = 201;
        return folder;
    }

    delete = async ({ params: { id } }: { params: { id: string } }) => {
        const folderId = parseInt(id);
        return await this.folderService.delete(folderId);
    }
}
