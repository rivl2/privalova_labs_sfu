
import { Link } from 'react-router-dom';

function PostList({ posts, onDelete }) {
  return (
    <div>
      <h2>Все публикации</h2>

      {posts.length === 0 && <p>Публикаций пока нет.</p>}

      {posts.map((post) => (
        <div className="post-card" key={post.id}>
          <h3>
            <Link to={`/posts/${post.id}`}>
              {post.title}
            </Link>
          </h3>

          <p>{post.content}</p>

          <small>Дата публикации: {post.date}</small>

          <br />

          <button
            className="delete-btn"
            onClick={() => onDelete(post.id)}
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default PostList;
