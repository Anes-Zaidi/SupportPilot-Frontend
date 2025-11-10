import { logger } from "@/app/core";
import { NextRequest, NextResponse } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs"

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
        params?: { [key: string]: string },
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

export const AuthMiddleware: Middleware.Middleware = async (
    request: Middleware.Request,
    next,
) => {
    const supabase = createMiddlewareClient({
        req: request,
        res: new NextResponse(),
    });

    const { 
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {    
        return NextResponse.json(
            {
                error: "Unauthorized",
            },
            {
                status: 401,
            },
        );
    }
    return next();
};

// export const POST = Middleware.handler(AuthMiddlware, CreateBusinessHandler);
