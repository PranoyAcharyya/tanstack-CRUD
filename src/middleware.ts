
import { NextRequest, NextResponse } from "next/server";

export function middleware(req:NextRequest){
    const {pathname} = req.nextUrl
    const refreshToken = req.cookies.get('refreshToken')?.value
    const role = req.cookies.get('role')?.value

    const isAdminRoute = pathname === "/admin"
    const isLoginRoute = pathname === "/login"

    if (isLoginRoute){
        if (refreshToken){
            if(role === 'admin'){
                return NextResponse.redirect(new URL('/admin',req.url))
            } 
            return NextResponse.redirect(new URL('/',req.url))
        }
        return NextResponse.next();
    }

     if (isAdminRoute){
        if (!refreshToken || role !== 'admin'){
            return NextResponse.redirect(new URL('/login',req.url))
        }
        return NextResponse.next();
    }

    return NextResponse.next()
    
}

export const config = {
    matcher:['/admin/:path*', '/login']
}