export function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem('pts_cart')
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveCartToStorage(cart) {
  try { localStorage.setItem('pts_cart', JSON.stringify(cart)) } catch {}
}
