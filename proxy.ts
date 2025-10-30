import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/chat")) {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      // Brak tokena → przekieruj do logowania
      return NextResponse.redirect(new URL("/", req.url));
    }
    try {
      const payload = jwt.verify(token, SECRET);
      return NextResponse.next();
    } catch (err) {
      // Token niepoprawny → przekieruj do logowania
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  // Inne ścieżki są dostępne
  return NextResponse.next();
}

// Ścieżki, które middleware obejmuje
export const config = {
  matcher: ["/chat/:path*"],
};
