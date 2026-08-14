exports.HomePage = class HomePage {

    constructor(page) {
        this.page = page;

        this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a';
        this.addToCartButton = '//a[normalize-space()="Add to cart"]';
        this.cart = '#cartur';
    }


    async addProductToCart(productName) {

        // Wait until products are available
        await this.page.locator(this.productList).first().waitFor({
            state: 'visible'
        });

        // Get number of products
        const productList = this.page.locator(this.productList);

        const count = await productList.count();

        console.log("Total products:", count);

        // Find required product
        for (let i = 0; i < count; i++) {

            const product = productList.nth(i);

            const name = await product.textContent();

            console.log("Product:", name);

            if (name && name.trim() === productName) {

                console.log("Found product:", productName);
        await this.page.waitForTimeout(10000);
                await product.click();

                break;
            }
        }

        // IMPORTANT:
        // Wait until product details page is loaded.
        await this.page.locator(this.addToCartButton).waitFor({
            state: 'visible',
            timeout: 15000
        });

        console.log("Add to cart button is visible");

        // Register dialog before clicking
        this.page.once('dialog', async dialog => {
            console.log("Alert:", dialog.message());
            await dialog.accept();
        });

        await this.page.locator(this.addToCartButton).click();

        console.log("Product added to cart");
    }


    async gotocart() {

        await this.page.locator(this.cart).click();
    }
}