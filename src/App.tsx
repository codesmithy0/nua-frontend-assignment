import { RouterProvider } from 'react-router-dom';
import { CartProvider } from './stores/CartContext';
import { router } from './router';

export default function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}
