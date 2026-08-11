declare global {
  namespace NodeJS {
    interface ProcessEnv {
      MONGODB_URI: string;

      AUTH_SECRET: string;
      GOOGLE_CLIENT_ID: string;
      GOOGLE_CLIENT_SECRET: string;

      STRIPE_SECRET_KEY: string;
      STRIPE_WEBHOOK_SECRET: string;
      NEXT_PUBLIC_BASE_URL: string;

      PAYPAL_CLIENT_ID: string;
      PAYPAL_CLIENT_SECRET: string;
      PAYPAL_MODE: "sandbox" | "production";

      JAZZCASH_MERCHANT_ID: string;
      JAZZCASH_PASSWORD: string;
      JAZZCASH_INTEGRITY_SALT: string;
      JAZZCASH_ENVIRONMENT: "sandbox" | "production";
    }
  }
}

export {};