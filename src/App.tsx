
import './App.css';
import { Routes, Route } from 'react-router-dom';
import CreatePost from './CreatePost';
import LoginPage from './LoginPage';
import EditPostPage from './EditPostPage';
import ViewAllPostsPage from './ViewAllPostsPage';


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/view-posts" element={<ViewAllPostsPage />} />
        <Route path="/edit-post/:id" element={<EditPostPage />} />
      </Routes>
    </>
  )
}
export default App;
