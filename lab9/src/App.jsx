
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Navbar from './components/Navbar';

import CalculatorPage from './pages/CalculatorPage';
import PostsPage from './pages/PostsPage';
import AddPostPage from './pages/AddPostPage';
import PostDetailsPage from './pages/PostDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/calculator" replace />}
        />

        <Route
          path="/calculator"
          element={<CalculatorPage />}
        />

        <Route
          path="/posts"
          element={<PostsPage />}
        />

        <Route
          path="/posts/new"
          element={<AddPostPage />}
        />

        <Route
          path="/posts/:id"
          element={<PostDetailsPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/calculator" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
