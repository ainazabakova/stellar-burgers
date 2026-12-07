import { expect, test } from '@playwright/test';

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.routeFromHAR('tests/hars/backend.har', {
      url: '**/api/**',
      notFound: 'abort',
    });

    await page.route('**/api/**', async (route) => {
      if (route.request().method() === 'OPTIONS') {
        await route.fulfill({
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'authorization, content-type',
          },
        });
        return;
      }

      await route.fallback();
    });
  });

  test('добавляет булку и начинку в конструктор', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Соберите бургер' })).toBeVisible();

    const bunCard = page
      .getByRole('listitem')
      .filter({ hasText: 'Краторная булка N-200i' });

    const fillingCard = page.getByRole('listitem').filter({ hasText: 'Соус Spicy-X' });

    await bunCard.getByRole('button', { name: 'Добавить' }).click();
    await fillingCard.getByRole('button', { name: 'Добавить' }).click();

    await expect(
      page.getByText('Краторная булка N-200i (верх)', { exact: true })
    ).toBeVisible();

    await expect(
      page.getByText('Краторная булка N-200i (низ)', { exact: true })
    ).toBeVisible();

    await expect(
      page.locator('span.constructor-element__text').filter({
        hasText: /^Соус Spicy-X$/,
      })
    ).toBeVisible();
  });

  test('открывает модальное окно выбранного ингредиента и закрывает его крестиком', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Соберите бургер' })).toBeVisible();

    await page.getByRole('link').filter({ hasText: 'Краторная булка N-200i' }).click();

    const modal = page.locator('#modals');

    await expect(
      modal.getByRole('heading', { name: 'Детали ингредиента' })
    ).toBeVisible();

    await expect(
      modal.getByRole('heading', { name: 'Краторная булка N-200i' })
    ).toBeVisible();

    await expect(modal.getByText('420', { exact: true })).toBeVisible();

    await modal.getByRole('button', { name: 'Закрыть' }).click();

    await expect(
      modal.getByRole('heading', { name: 'Детали ингредиента' })
    ).toBeHidden();
  });

  test('закрывает модальное окно другого ингредиента по клику на оверлей', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Соберите бургер' })).toBeVisible();

    await page.getByRole('link').filter({ hasText: 'Соус Spicy-X' }).click();

    const modal = page.locator('#modals');

    await expect(
      modal.getByRole('heading', { name: 'Детали ингредиента' })
    ).toBeVisible();

    await expect(modal.getByRole('heading', { name: 'Соус Spicy-X' })).toBeVisible();

    await expect(modal.getByText('300', { exact: true })).toBeVisible();

    await modal
      .locator('[class*="modal-overlay__overlay"]')
      .click({ position: { x: 2, y: 2 } });

    await expect(
      modal.getByRole('heading', { name: 'Детали ингредиента' })
    ).toBeHidden();
  });

  test('создаёт заказ, отображает его номер и очищает конструктор', async ({
    page,
    context,
  }) => {
    await context.addCookies([
      {
        name: 'accessToken',
        value: 'mock-access-token',
        url: 'http://localhost:4000',
      },
    ]);

    await page.addInitScript(() => {
      window.localStorage.setItem('refreshToken', 'mock-refresh-token');
    });

    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Соберите бургер' })).toBeVisible();

    const bunCard = page
      .getByRole('listitem')
      .filter({ hasText: 'Краторная булка N-200i' });

    const fillingCard = page.getByRole('listitem').filter({ hasText: 'Соус Spicy-X' });

    await bunCard.getByRole('button', { name: 'Добавить' }).click();
    await fillingCard.getByRole('button', { name: 'Добавить' }).click();

    await expect(
      page.getByText('Краторная булка N-200i (верх)', { exact: true })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Оформить заказ' }).click();

    await expect(page.getByText('98765', { exact: true })).toBeVisible();

    await expect(page.getByText('Ваш заказ начали готовить')).toBeVisible();

    await expect(page.getByText('Выберите булки')).toHaveCount(2);

    await expect(page.getByText('Выберите начинку')).toBeVisible();

    await page.getByRole('button', { name: 'Закрыть' }).click();

    await expect(page.getByText('98765', { exact: true })).toBeHidden();
  });
});
