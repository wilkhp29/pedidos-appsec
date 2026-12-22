import test from 'node:test'
import assert from 'node:assert/strict'
import {createStore} from './orders.mjs'
const a = {restaurantId:'A'}, b = {restaurantId:'B'}
test('um identificador pode se repetir em restaurantes distintos',()=>{
  const store = createStore()
  store.create(a,'42')
  store.create(b,'42')
  store.confirm(a,'42')
  assert.equal(store.status(b,'42').paid,false)
})
test('pedido de outra loja fica fora do contexto de leitura e escrita',()=>{
  const store = createStore()
  store.create(a,'42')
  assert.equal(store.status(b,'42'),undefined)
  assert.throws(()=>store.confirm(b,'42'),/Unknown order/)
  assert.equal(store.status(a,'42').paid,false)
})
test('contexto é obrigatório',()=>{
  const store = createStore()
  for(const identity of [undefined,{}, {restaurantId:' '}])
    for(const method of ['create','confirm','status'])
      assert.throws(()=>store[method](identity,'42'),/Missing restaurant/)
})
test('a repetição da confirmação não gera nova transição',()=>{
  const store = createStore()
  store.create(a,'42')
  assert.equal(store.confirm(a,'42'),true)
  assert.equal(store.confirm(a,'42'),false)
  assert.equal(store.status(a,'42').paid,true)
})
test('a resposta não altera o estado interno',()=>{
  const store = createStore()
  store.create(a,'42')
  store.status(a,'42').paid = true
  assert.equal(store.status(a,'42').paid,false)
})
test('cadastro repetido não apaga um pagamento',()=>{
  const store = createStore()
  store.create(a,'42')
  store.confirm(a,'42')
  assert.throws(()=>store.create(a,'42'),/Duplicate order/)
  assert.equal(store.status(a,'42').paid,true)
})
