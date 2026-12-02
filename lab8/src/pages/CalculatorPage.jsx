
import { useState, useEffect } from 'react';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

function CalculatorPage() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [];
  });

  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(products.map((product) =>
      product.id === updatedProduct.id ? updatedProduct : product
    ));

    setEditingProduct(null);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));

    if (editingProduct?.id === id) {
      setEditingProduct(null);
    }
  };

  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div className="container">
      <h1>Калькулятор продуктов</h1>

      <ProductForm
        onAdd={addProduct}
        editingProduct={editingProduct}
        onUpdate={updateProduct}
        onCancel={() => setEditingProduct(null)}
      />

      <ProductTable
        products={products}
        onDelete={deleteProduct}
        onEdit={setEditingProduct}
      />

      <h2 className="total">
        Итого: {total.toFixed(2)} ₽
      </h2>
    </div>
  );
}

export default CalculatorPage;
