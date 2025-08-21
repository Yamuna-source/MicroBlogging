import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../src/app/store';
import Pagination from './Pagination';

interface Post {
  id: number;
  title: string;
  content: string;
  author: {
    id: string;
    username: string;
  };
  createdAt: string;
}

const ViewAllPostsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const itemsPerPage = 5;

  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const fetchPosts = async (page: number) => {
    try {
      const response = await axios.get(`http://localhost:3001/posts?_page=${page}&_limit=${itemsPerPage}`);
      const totalCount = parseInt(response.headers['x-total-count'], 5);
      setPosts(response.data);
      setTotalPages(Math.ceil(totalCount / itemsPerPage));
    } catch (error) {
      console.error('Failed to fetch posts', error);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this post?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3001/posts/${id}`);
      fetchPosts(currentPage); // Refresh current page
      alert('Post deleted successfully!');
    } catch (error) {
      alert('Failed to delete post');
    }
  };

  const handleEdit = (id: number) => {
    navigate(`/edit-post/${id}`);
  };

  useEffect(() => {
    fetchPosts(currentPage);
  }, [currentPage]);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">All Blog Posts</h2>
      {posts.map((post) => (
        <div key={post.id} className="border p-4 mb-4 rounded">
          <h3 className="text-xl font-semibold">{post.title}</h3>
          <p className="text-gray-700">{post.content}</p>
          <p className="text-sm text-gray-500">
            By {post.author.username} on {new Date(post.createdAt).toLocaleString()}
          </p>

          <div className="mt-2 space-x-2">
            {user?.role === 'blogger' && String(user.id) === String(post.author.id) && (
              <>
                <button onClick={() => handleEdit(post.id)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(post.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              </>
            )}
          </div>
        </div>
      ))}

      {/* Pagination Component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Create and Logout Buttons */}
      <div className="mt-6 space-x-4">
        {user?.role === 'blogger' && (
          <button type="button" className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => navigate('/create-post')}>
            Create new post
          </button>
        )}
        <button type="button" className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => navigate('/')}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default ViewAllPostsPage;
