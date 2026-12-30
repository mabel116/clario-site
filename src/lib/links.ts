const rawAppUrl = process.env.NEXT_PUBLIC_APP_URL;
if (!rawAppUrl) {
  throw new Error("NEXT_PUBLIC_APP_URL is required");
}

const parsed = new URL(rawAppUrl);
if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
  throw new Error("NEXT_PUBLIC_APP_URL must start with http:// or https://");
}

export const SIGN_UP = new URL("/sign-up", parsed).href;
export const SIGN_IN = new URL("/sign-in", parsed).href;
