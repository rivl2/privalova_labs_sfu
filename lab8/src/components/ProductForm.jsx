
import { useState, useEffect } from 'react';

function ProductForm({ onAdd, editingProduct, onUpdate, onCancel }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(String(editingProduct.price));
      setQuantity(String(editingProduct.quantity));
    } else {
      setName('');
      setPrice('');
      setQuantity('');
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || Number(price) <= 0 || Number(quantity) <= 0) {
      alert('Заполните все поля корректно!');
      return;
    }

    const product = {
      id: editingProduct ? editingProduct.id : Date.now(),
      name: name.trim(),
      price: Number(price),
      quantity: Number(quantity)
    };

    if (editingProduct) {
      onUpdate(product);
    } else {
      onAdd(product);
    }

    setName('');
    setPrice('');
    setQuantity('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>{editingProduct ? 'Редактирование продукта' : 'Добавить продукт'}</h2>

      <input
        type="text"
        placeholder="Название продукта"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        maxLength={100}
      />

      <input
        type="number"
        placeholder="Цена за единицу"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        min="0.01"
        step="0.01"
        required
      />

      <input
        type="number"
        placeholder="Количество"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        min="1"
        step="1"
        required
      />

      <button type="submit">
        {editingProduct ? 'Сохранить изменения' : 'Добавить'}
      </button>

      {editingProduct && (
        <button type="button" onClick={onCancel} className="cancel-btn">
          Отмена
        </button>
      )}
    </form>
  );
}

export default ProductForm;
