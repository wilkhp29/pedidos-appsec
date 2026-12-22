// The caller provides identity from a trusted authentication layer.
export function createStore() {
  const orders = new Map()
  function partition(identity) {
    const id = identity?.restaurantId
    if (typeof id !== 'string' || !id.trim()) throw new Error('Missing restaurant')
    if (!orders.has(id)) orders.set(id, new Map())
    return orders.get(id)
  }
  function checkId(id) {
    if (typeof id !== 'string' || !id.trim()) throw new Error('Missing order')
  }
  return {
    create(identity, id) {
      checkId(id)
      const rows = partition(identity)
      if (rows.has(id)) throw new Error('Duplicate order')
      rows.set(id, { id, paid: false })
    },
    status(identity, id) {
      checkId(id)
      const row = partition(identity).get(id)
      return row && { ...row }
    },
    // Only call after checking the payment with the provider.
    confirm(identity, id) {
      checkId(id)
      const row = partition(identity).get(id)
      if (!row) throw new Error('Unknown order')
      if (row.paid) return false
      row.paid = true
      return true
    }
  }
}
