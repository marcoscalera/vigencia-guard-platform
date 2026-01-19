import { test, expect } from '@playwright/test';

test('Deve validar uma licença com sucesso', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.getByPlaceholder('Ex: Licença de Operação').fill('Licença Automatizada');

  await page.locator('input[type="date"]').fill('2030-12-31');

  await page.getByRole('button', { name: 'Consultar Vigência' }).click();

  await expect(page.locator('.status-msg')).toContainText('Licença Válida');
});

test('Deve bloquear uma licença vencida', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.getByPlaceholder('Ex: Licença de Operação').fill('Licença Velha');
  
  await page.locator('input[type="date"]').fill('2020-01-01');

  await page.getByRole('button', { name: 'Consultar Vigência' }).click();

  await expect(page.locator('.status-msg')).toContainText('Vencida');
});