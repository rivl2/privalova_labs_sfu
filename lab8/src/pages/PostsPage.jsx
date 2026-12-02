
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostList from '../components/PostList';

function PostsPage({ posts, setPosts }) {
  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <div className="container">
      <h1>Мои публикации</h1>

      <Link to="/posts/new">
        <button>Создать публикацию</button>
      </Link>

      <PostList
        posts={posts}
        onDelete={deletePost}
      />
    </div>
  );
}

export default PostsPage;
