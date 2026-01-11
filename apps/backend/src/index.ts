import { Elysia } from 'elysia';
import { swagger } from '@elysiajs/swagger';
import { folderRoutes } from './routes/folder.route';
import { cors } from '@elysiajs/cors';
import { FolderRepository } from './repositories/folder.repository';
import { FolderService } from './services/folder.service';
import { FolderController } from './controllers/folder.controller';

const folderRepository = new FolderRepository();
const folderService = new FolderService(folderRepository);
const folderController = new FolderController(folderService);

const app = new Elysia()
    .use(cors())
    .use(swagger())
    // Logger Middleware
    .onRequest(({ request }) => {
        console.log(`[${new Date().toISOString()}] ${request.method} ${request.url}`);
    })
    // Security Headers Middleware
    .onAfterHandle(({ set }) => {
        set.headers['X-Content-Type-Options'] = 'nosniff';
        set.headers['X-Frame-Options'] = 'DENY';
        set.headers['X-XSS-Protection'] = '1; mode=block';
    })
    // Global Error Handler
    .onError(({ code, error, set }) => {
        console.error(`[ERROR] ${code}:`, error);

        if (code === 'NOT_FOUND') {
            set.status = 404;
            return {
                success: false,
                message: 'Resource not found',
                error: error.message
            };
        }

        set.status = 500;
        return {
            success: false,
            message: 'Internal Server Error',
            error: error.message
        };
    })
    // Root Endpoint
    .get('/', () => ({
        name: 'Infokes Backend API',
        version: '1.0.0'
    }))
    .group('/api/v1', app => app
        .use(folderRoutes(folderController))
    )
    .listen(3000);

console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}\n` +
    `📝 Swagger documentation at http://${app.server?.hostname}:${app.server?.port}/swagger`
);
