
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

import {
  addProduct,
  updateProduct,
  deleteProduct
} from '../redux/productsSlice';

function CalculatorPage() {
  const products = useSelector((state) => state.products);

  const dispatch = useDispatch();

  const [editingProduct, setEditingProduct] = useState(null);

  const handleAdd = (product) => {
    dispatch(addProduct(product));
  };

  const handleUpdate = (product) => {
    dispatch(updateProduct(product));
    setEditingProduct(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));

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
        onAdd={handleAdd}
        editingProduct={editingProduct}
        onUpdate={handleUpdate}
        onCancel={() => setEditingProduct(null)}
      />

      <ProductTable
        products={products}
        onDelete={handleDelete}
        onEdit={setEditingProduct}
      />

      <h2 className="total">
        Итого: {total.toFixed(2)} ₽
      </h2>
    </div>
  );
}

export default CalculatorPage;
