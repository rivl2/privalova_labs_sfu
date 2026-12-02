
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import PostList from '../components/PostList';
import { deletePost } from '../redux/postsSlice';

function PostsPage() {
  const posts = useSelector((state) => state.posts);

  const dispatch = useDispatch();

  const handleDelete = (id) => {
    dispatch(deletePost(id));
  };

  return (
    <div className="container">
      <h1>Мои публикации</h1>

      <Link to="/posts/new">
        <button>Создать публикацию</button>
      </Link>

      <PostList
        posts={posts}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default PostsPage;
