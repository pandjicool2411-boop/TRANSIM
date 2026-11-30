import { describe, expect, it } from 'vitest'
import { validateImport, nextCode, emptyData, loadData, STORAGE_KEY } from './storage.js'

describe('storage schema', () => {
  it('generates the first unused route code without reuse', () => expect(nextCode('TR',['TR-001','TR-002'])).toBe('TR-003'))
  it('accepts a coherent schema v1 document', () => {
    const data=emptyData();data.stops=[{id:'s1',code:'ST-001',name:'First'},{id:'s2',code:'ST-002',name:'Second'}];data.routes=[{id:'r1',code:'TR-001',name:'Route',stopIds:['s1','s2']}];data.usedRouteCodes=['TR-001'];data.usedStopCodes=['ST-001','ST-002']
    expect(validateImport(data)).toBe(true)
  })
  it('rejects duplicate IDs and missing stop relations', () => {
    const data=emptyData();data.stops=[{id:'s1',code:'ST-001'},{id:'s1',code:'ST-002'}]
    expect(()=>validateImport(data)).toThrow(/ID halte duplikat/)
    data.stops=[{id:'s1',code:'ST-001',name:'First'}];data.routes=[{id:'r',code:'TR-001',name:'Route',stopIds:['s1','missing']}]
    expect(()=>validateImport(data)).toThrow(/Relasi halte/)
  })
  it('does not overwrite a corrupt local backup during startup', () => {
    localStorage.setItem(STORAGE_KEY,'{broken json')
    expect(loadData().storageError).toBeTruthy()
    expect(localStorage.getItem(STORAGE_KEY)).toBe('{broken json')
  })
})
