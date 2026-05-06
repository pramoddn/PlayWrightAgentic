import dotenv from "dotenv";
import path from "path";

export class EnvConfig {
    private static instance: EnvConfig;

    constructor() {
        const envFile = process.env.ENV || "preProd";
        const envPath = path.resolve(__dirname, `../../env/${envFile}.env`);
        dotenv.config({ path: envPath });
    }

    static getInstance(): EnvConfig {
        if (!EnvConfig.instance) {
            EnvConfig.instance = new EnvConfig();
        }
        return EnvConfig.instance;
    }

    getBaseUrl(): string {
        return process.env.BASE_URL || "https://opensource-demo.orangehrmlive.com/";
    }

    getDefaultUsername(): string {
        return process.env.DEFAULT_USERNAME || "Admin";
    }

    getDefaultPassword(): string {
        return process.env.DEFAULT_PASSWORD || "admin123";
    }

    getHeadless(): boolean {
        return process.env.HEADLESS !== "false";
    }

    getSlowMo(): number {
        return parseInt(process.env.SLOW_MO || "0", 10);
    }

    getTimeout(): number {
        return parseInt(process.env.TIMEOUT || "30000", 10);
    }

    getBrowser(): string {
        return process.env.BROWSER || "chromium";
    }

    getEnv(): string {
        return process.env.ENV || "preProd";
    }
}

export const envConfig = EnvConfig.getInstance();
