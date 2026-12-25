import { createRoot } from 'react-dom/client'
import { Shop } from './Shop'

const products = [{ id: 1, name: '<b>Made-up mug</b>', price: 5 }]

createRoot(document.getElementById('root')!).render(<Shop products={products} />)
