
function ProductTable({ products, onDelete, onEdit }) {
  return (
    <div>
      <h2>Список покупок</h2>

      <table>
        <thead>
          <tr>
            <th>Название</th>
            <th>Цена за единицу</th>
            <th>Количество</th>
            <th>Стоимость</th>
            <th>Действия</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              onDoubleClick={() => onEdit(product)}
              title="Двойной клик для редактирования"
            >
              <td>{product.name}</td>
              <td>{product.price.toFixed(2)} ₽</td>
              <td>{product.quantity}</td>
              <td>
                {(product.price * product.quantity).toFixed(2)} ₽
              </td>
              <td>
                <button onClick={() => onEdit(product)}>
                  Изменить
                </button>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(product.id)}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && (
        <p>Покупок пока нет. Добавьте первый продукт!</p>
      )}
    </div>
  );
}

export default ProductTable;
