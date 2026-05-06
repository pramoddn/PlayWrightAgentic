import { Page } from "@playwright/test";
import logger from "../helper/util/logger";

export const fixture = {
    page: undefined as unknown as Page,
    logger: logger,
    token: undefined as string | undefined,

    setToken(token: string): void {
        this.token = token;
    },

    getToken(): string | undefined {
        return this.token;
    },
};
