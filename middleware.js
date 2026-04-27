import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
        authorized: ({ token, req }) => {
    if (req.nextUrl.pathname.startsWith("/admin")) {
        return token?.role === "ADMIN";
    }
    return !!token;
    }
  },
});

export const config = {
  matcher: ["/dashboard", "/clients", "/factures", "/articles","/suivi","/categories","/","/login","/users"],
};
