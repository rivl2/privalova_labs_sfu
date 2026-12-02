
import { useState } from 'react';

function PostForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert('Заполните все поля!');
      return;
    }

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      date: new Date().toLocaleString('ru-RU')
    };

    onAdd(newPost);

    setTitle('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Создать пост</h2>

      <input
        type="text"
        placeholder="Название поста"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        maxLength={150}
      />

      <textarea
        placeholder="Текст поста"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows="5"
      />

      <button type="submit">Опубликовать</button>
    </form>
  );
}

export default PostForm;
