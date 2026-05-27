#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

// Try to load .env.local for local development verification
const envLocalPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envLocalPath)) {
  const envLocal = fs.readFileSync(envLocalPath, "utf8");
  envLocal.split("\n").forEach((line) => {
    const [key, ...valueParts] = line.split("=");
    if (key && valueParts.length > 0) {
      const value = valueParts.join("=").trim();
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  });
}

// List of required environment variables for local/dev server
const required = [
  "DATABASE_URL",
  "DATABASE_URL_UNPOOLED",
  "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY",
  "CLERK_SECRET_KEY",
  "NEXT_PUBLIC_CLERK_SIGN_IN_URL",
  "NEXT_PUBLIC_CLERK_SIGN_UP_URL",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "NEXT_PUBLIC_STRIPE_PRICE_ID_PRO_MONTHLY",
  "NEXT_PUBLIC_STRIPE_PRICE_ID_PRO_PLUS_MONTHLY",
  "NEXT_PUBLIC_STRIPE_PRODUCT_ID_PRO",
  "NEXT_PUBLIC_STRIPE_PRODUCT_ID_PRO_PLUS",
  "OPENAI_API_KEY",
  "BLOB_READ_WRITE_TOKEN",
  "NEXT_PUBLIC_BASE_URL",
];

const missing = required.filter((k) => {
  const v = process.env[k];
  return !v || v.toString().trim() === "";
});

if (missing.length > 0) {
  console.error("Missing required environment variables:", missing.join(", "));
  process.exit(1);
}

console.log("Environment validation passed: all required keys are set.");
