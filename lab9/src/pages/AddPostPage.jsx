
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import PostForm from '../components/PostForm';
import { addPost } from '../redux/postsSlice';

function AddPostPage() {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleAdd = (post) => {
    dispatch(addPost(post));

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
