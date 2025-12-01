"use client"

import { getCurrentSupabaseUser } from "../lib/session"
import { useEffect } from "react"
import { useRouter } from "next/navigation";
import { getLogger } from "../core";
import { useUserStore } from "../lib/states/UserState";


const logger = getLogger("AuthLayout");

export function AuthLayout({
    children,   
}: {
    children: React.ReactNode
}) {
    const router = useRouter();
    const initializeAuth = useUserStore((state) => state.initializeAuth);
    const isAuthenticated = useUserStore((state) => state.isAuthenticated);

    const UnallowedUrls = ['/dashboard', '/copilots' , '/api']

  
    // Initialize auth state on mount
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    // Every thing must be withing the useEffect to avoid SSR issues
    useEffect(() => {
        (async () => {
            const user = await getCurrentSupabaseUser()

            if(user){
                logger.debug("AuthLayout: User is authenticated: ", user)
            }else{
                logger.debug("AuthLayout: No authenticated user found")
            }

            const url = window.location.href

            for(const unallowedUrl of UnallowedUrls){
                if(!user && url.includes(unallowedUrl)){  
                    logger.debug(`AuthLayout: Redirecting to /signup as user is not authenticated and trying to access ${unallowedUrl}`)
                    router.push('/signup')
                    return
                }
            }
        })();
    // Dont add user to dependencies to avoid infinite loop
    }, [])
    

    return (
        <>
            {children}
        </>
    )
}