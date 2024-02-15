import type { Application } from 'express';
import authorizationMiddleware from './authorization-middleware.js';
import type { LogProvider } from '../logger.js';
import { ApiTokenType } from '../types/model.js';
import { ApiUser } from '../types/api-user.js';
import type { IApiRequest } from '../routes/unleash-types.js';

function ossAuthHook(
    app: Application,
    getLogger: LogProvider,
    baseUriPath: string,
): void {
    app.use(`${baseUriPath}/api/client`, (req: IApiRequest, res, next) => {
        if (!req.user) {
            req.user = new ApiUser({
                tokenName: 'unauthed-default-client',
                permissions: [],
                environment: 'default',
                type: ApiTokenType.CLIENT,
                project: '*',
                secret: 'a',
            });
        }
        next();
    });

    app.use(
        `${baseUriPath}/api/admin`,
        authorizationMiddleware(getLogger, baseUriPath),
    );

    app.use(
        `${baseUriPath}/logout`,
        authorizationMiddleware(getLogger, baseUriPath),
    );
}
export default ossAuthHook;
