export interface Product {
  id: number
  name: string
  price: number
}

export function Shop({ products }: { products: Product[] }) {
  async function buy(product: Product) {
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
