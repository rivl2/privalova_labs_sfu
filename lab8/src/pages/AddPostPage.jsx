
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';

function AddPostPage({ onAdd }) {
  const navigate = useNavigate();

  const handleAdd = (post) => {
    onAdd(post);
    navigate('/posts');
  };

  return (
    <div className="container">
      <h1>Новая публикация</h1>

      <PostForm onAdd={handleAdd} />
    </div>
  );
}

export default AddPostPage;
