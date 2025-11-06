import { logger } from "@/app/core";
import { NextRequest, NextResponse } from "next/server";

export namespace Middleware {
    export class Request extends NextRequest {
        public data: Map<string, any>;
        constructor(req: NextRequest) {
            super(req);
            this.data = new Map();
        }
    }

    export class Response extends NextResponse {}

    export type Middleware = (
        request: Request,
        next: () => void,
    ) => Promise<Response | void>;

    type NextRouterHandler = (request: NextRequest) => Promise<NextResponse>;
    export function handler(...middlewares: Middleware[]): NextRouterHandler {
        const routeHandler: NextRouterHandler = async (req: NextRequest) => {
            // create request wrapper
            const request = new Request(req);
            try {
                // create response wrapper
                let response = new Response();
                // execute all of the middlewares
                let curr = middlewares[0];
                for (const next of middlewares.slice(1)) {
                    response = await curr(request, next);
                }
                return response;
            } catch (error) {
                // in case we catch an unhandled error
                logger.error(`failed processing ${req.url}`, error);
                return NextResponse.json(
                    {
                        error: "Internal Server Error",
                    },
                    {
                        status: 500,
                    },
                );
            }
        };
        return routeHandler;
    }
}

// export const POST = Middleware.handler(AuthMiddlware, CreateBusinessHandler);

// const AuthMiddleware: Middleware.Middleware = async (
//     request: Middleware.Request,
//     next,
// ) => {
//     // TODO: get user JWT from request header
//     const user = { name: "anis", age: 19 };
//     request.data.set("user", user);
//     return next();
// };
