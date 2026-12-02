
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';

import CalculatorPage from './pages/CalculatorPage';
import PostsPage from './pages/PostsPage';
import AddPostPage from './pages/AddPostPage';
import PostDetailsPage from './pages/PostDetailsPage';

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('posts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => {
    setPosts((prevPosts) => [...prevPosts, post]);
  };

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/calculator" replace />} />

        <Route
          path="/calculator"
          element={<CalculatorPage />}
        />

        <Route
          path="/posts"
          element={
            <PostsPage
              posts={posts}
              setPosts={setPosts}
            />
          }
        />

        <Route
          path="/posts/new"
          element={<AddPostPage onAdd={addPost} />}
        />

        <Route
          path="/posts/:id"
          element={<PostDetailsPage posts={posts} />}
        />

        <Route path="*" element={<Navigate to="/calculator" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
