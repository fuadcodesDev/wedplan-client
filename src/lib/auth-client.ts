import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "https://wedplan-server-b3ex.onrender.com",
  fetchOptions: {
    credentials: "include",
  },
});