import { test, expect } from '@playwright/test'

test('navigate between the five main areas',async({page})=>{
  await page.goto('/')
  await expect(page.getByRole('heading',{name:/Rute bergerak/})).toBeVisible()
  await page.getByRole('link',{name:/Kelola Rute/}).last().click()
  await expect(page.getByRole('heading',{name:'Kelola rute'})).toBeVisible()
  await page.getByRole('link',{name:/Pembelajaran/}).click()
  await expect(page.getByRole('heading',{name:'Pembelajaran'})).toBeVisible()
  await page.getByRole('link',{name:/Tentang/}).click()
  await expect(page.getByRole('heading',{name:'Tentang TRANSIM'})).toBeVisible()
})

test('create and save a route with two stops',async({page})=>{
  await page.goto('/rute')
  await page.getByRole('button',{name:'Rute baru'}).click()
  await page.getByLabel('Nama rute').fill('Koridor Demo')
  await page.getByPlaceholder('Nama halte').fill('Terminal Utama')
  await page.getByRole('button',{name:'Tambah'}).click()
  await page.getByPlaceholder('Nama halte').fill('Kampus')
  await page.getByRole('button',{name:'Tambah'}).click()
  await page.getByRole('button',{name:/Simpan rute/}).click()
  await expect(page.locator('.route-card').filter({hasText:'Koridor Demo'})).toBeVisible()
  await expect(page.getByRole('button',{name:/Ekspor JSON/})).toBeVisible()
})

test('teaching quiz starts from a selected topic',async({page})=>{
  await page.goto('/belajar')
  await page.getByRole('button',{name:/Kuis materi/}).click()
  await expect(page.getByText(/PERTANYAAN 1 \/ 10/)).toBeVisible()
  await expect(page.locator('.answer')).toHaveCount(4)
})

test('simulation does not run without the real C/WASM artifact',async({page})=>{
  await page.goto('/simulasi')
  await expect(page.getByText(/C\/WASM belum dibangun/)).toBeVisible()
  await expect(page.getByRole('button',{name:/Mulai simulasi/})).toBeDisabled()
})
