import { Elysia, t } from 'elysia';
import { FolderController } from '../controllers/folder.controller';

export const folderRoutes = (controller: FolderController) => new Elysia({ prefix: '/folders' })
    .get('/', controller.getAll)

    .get('/:id', controller.getById)
    .post('/', controller.create, {
        body: t.Object({
            name: t.String(),
            parentId: t.Optional(t.Number())
        })
    })
    .delete('/:id', controller.delete);
