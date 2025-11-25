// @ts-check
import { test, expect } from '@playwright/test';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../backend/data/emr.sqlite');

test('create patient via UI and verify in DB', async ({ page, baseURL }) => {
  await page.goto(baseURL || 'http://localhost:8080');
  await page.getByLabel('First Name').fill('PW');
  await page.getByLabel('Last Name').fill('Tester');
  await page.getByLabel('DOB').fill('1991-02-03');
  await page.getByLabel('Insurance ID').fill('PW-INS-1');
  await page.getByRole('button', { name: 'Create' }).click();
  await page.getByRole('button', { name: 'Refresh' }).click();
  await expect(page.locator('#patientTable')).toContainText('PW Tester');

  const db = await open({ filename: dbPath, driver: sqlite3.Database });
  const row = await db.get('SELECT * FROM patients WHERE firstName=? AND lastName=? ORDER BY id DESC', ['PW','Tester']);
  expect(row).toBeTruthy();
  await db.close();
});
