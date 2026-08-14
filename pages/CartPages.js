exports.CartPages = class CartPages {

    constructor(page) {
        this.page = page;
        this.tableRow = '//table//tr//td[2]';
    }

    async checkProductInCart(productName) {

        const tableRows = this.page.locator(this.tableRow);

        // Wait until at least one cart row is available
        await tableRows.first().waitFor({
            state: 'visible',
            timeout: 10000
        });

        const count = await tableRows.count();

        console.log("Products in cart:", count);

        for (let i = 0; i < count; i++) {

            const row = tableRows.nth(i);

            const name = await row.textContent();

            console.log("Cart product:", name);

            if (name && name.trim() === productName) {
                return true;
            }
        }

        return false;
    }
}