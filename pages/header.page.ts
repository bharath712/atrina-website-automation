import { test, expect } from "@playwright/test";

export class HeaderPage {

    constructor(private page: any) {

    }


    async verifyHeaderSectionMenus(label) {
        // Verify the header section menu items
        const headerMenu = this.page.getByRole('listitem', { name: label });
    }

}