import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import ProductListing from '../pages/ProductListing/ProductListing';
import ProductDetail from '../pages/ProductDetail/ProductDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <ProductListing /> },
      { path: 'product/:id', element: <ProductDetail /> },
    ],
  },
]);
