import { test, expect, Page } from '@playwright/test';

class ProductsPage {
  constructor(private page: Page) {}

  async loginAsAdmin() {
    await this.page.goto('/#/login');
    await this.page.getByLabel('Email').fill('admin@shopdesk.test');
    await this.page.getByLabel('Password').fill('Admin123!');
    await this.page.getByRole('button', { name: 'Log in' }).click();
    await expect(this.page.getByRole('heading', { name: 'Products' })).toBeVisible();
  }
  async search(text: string) {
    await this.page.getByTestId('product-search').fill(text);
  }
  rows() {
    return this.page.getByTestId('product-row');
  }
  async openCreateForm() {
    await this.page.getByTestId('create-product-button').click();
  }
  async create(p: { name: string; sku: string; price: string; stock: string; category: string }) {
    await this.openCreateForm();
    await this.page.getByLabel('Name').fill(p.name);
    await this.page.getByLabel('SKU').fill(p.sku);
    await this.page.getByLabel('Category').selectOption(p.category);
    await this.page.getByLabel('Price (USD)').fill(p.price);
    await this.page.getByLabel('Stock').fill(p.stock);
    await this.save();
  }
  async save() {
    await this.page.getByTestId('save-product-button').click();
  }
}

test.describe('Products', () => {
  let products: ProductsPage;

  test.beforeEach(async ({ page }) => {
    products = new ProductsPage(page);
    await products.loginAsAdmin();
  });

  test('PRD-01 lists products @smoke', async () => {
    await expect(products.rows()).toHaveCount(10);
  });

  test('PRD-02 search by name @smoke', async () => {
    await products.search('mouse');
    await expect(products.rows().filter({ hasNotText: /mouse/i })).toHaveCount(0);
    await expect(products.rows().first()).toContainText(/mouse/i);
  });

  test('PRD-03 search with no result shows empty state', async ({ page }) => {
    await products.search('zzzzzz');
    await expect(page.getByTestId('empty-state')).toBeVisible();
  });

  test('PRD-09 create product (valid) @smoke', async ({ page }) => {
    const id = Date.now();
    await products.create({ name: `Test product ${id}`, sku: `T-${id}`, price: '19.99', stock: '10', category: 'Office' });
    await expect(page.getByTestId('product-title')).toHaveText(`Test product ${id}`);
  });

  test('PRD-10 required field validation', async ({ page }) => {
    await products.openCreateForm();
    await products.save();
    await expect(page.getByTestId('error-name')).toBeVisible();
    await expect(page.getByTestId('error-price')).toBeVisible();
  });

  test('PRD-11 negative price rejected', async ({ page }) => {
    await products.create({ name: 'Bad price', sku: 'BAD-1', price: '-5', stock: '1', category: 'Office' });
    await expect(page.getByTestId('error-price')).toBeVisible();
  });
});
