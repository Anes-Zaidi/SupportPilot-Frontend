import { logger } from "@/app/core";
import { NextRequest, NextResponse } from "next/server";

namespace Middleware {
    export class Request extends NextRequest {
        public data: Map<string, any>;
        constructor(req: NextRequest) {
            super(req);
            this.data = new Map();
        }
    }
    export class Response extends NextResponse {}

    export type NextFn = () => void;
    type MiddlewareHandlerFn = (
        request: Request,
        next: NextFn,
    ) => Promise<Response>;
    type NextRouterHandler = (request: NextRequest) => Promise<NextResponse>;

    export function handler(
        ...middlewares: MiddlewareHandlerFn[]
    ): NextRouterHandler {
        const routeHandler: NextRouterHandler = async (req: NextRequest) => {
            // create request and response wrappers
            const request = new Request(req);
            try {
                let response = new Response();
                for (const middleware of middlewares) {
                    let next = false;
                    response = await middleware(request, () => (next = true));
                    if (!next) break;
                }
                return response;
            } catch (error) {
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
