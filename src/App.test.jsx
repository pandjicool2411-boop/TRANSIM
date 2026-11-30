import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { STORAGE_KEY } from './lib/storage.js'

afterEach(()=>{cleanup();localStorage.clear()})
describe('TRANSIM frontend',()=>{
 it('shows the primary navigation and landing page',async()=>{render(<MemoryRouter><App/></MemoryRouter>);await waitFor(()=>expect(screen.getByRole('heading',{name:/Rute bergerak/})).toBeInTheDocument());expect(screen.getByRole('navigation',{name:'Navigasi utama'})).toBeInTheDocument()})
 it('blocks saving a route with fewer than two stops',()=>{render(<MemoryRouter initialEntries={['/rute']}><App/></MemoryRouter>);fireEvent.click(screen.getByRole('button',{name:/Rute baru/i}));fireEvent.change(screen.getByLabelText('Nama rute'),{target:{value:'Koridor Test'}});expect(screen.getByRole('button',{name:/Simpan rute/i})).toBeDisabled();expect(localStorage.getItem(STORAGE_KEY)).toBeTruthy()})
})
