export function Shop({ products }) {
  async function buy(product) {
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ customer_email: 'buyer@example.invalid', product_id: product.id, paid: true }),
    })
    alert('Thank you!')
  }
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id} dangerouslySetInnerHTML={{ __html: p.name }} onClick={() => buy(p)} />
      ))}
    </ul>
  )
}
