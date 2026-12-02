
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function PostDetailsPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const posts = useSelector((state) => state.posts);

  const post = posts.find(
    (item) => item.id === Number(id)
  );

  if (!post) {
    return (
      <div className="container">
        <h2>Публикация не найдена</h2>

        <button onClick={() => navigate('/posts')}>
          Вернуться к публикациям
        </button>
      </div>
    );
  }

  return (
    <div className="container post-details">
      <h1>{post.title}</h1>

      <small>
        Дата публикации: {post.date}
      </small>

      <p>{post.content}</p>

      <button onClick={() => navigate('/posts')}>
        Назад к публикациям
      </button>
    </div>
  );
}

export default PostDetailsPage;
