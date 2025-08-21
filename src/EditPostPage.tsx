import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

const EditPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      const response = await axios.get(`http://localhost:3001/posts/${id}`);
      setPost(response.data);
    };
    fetchPost();
  }, [id]);

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    content: Yup.string().required('Content is required'),
  });

  const handleSubmit = async (values: { title: string; content: string }) => {
    try {
      await axios.put(`http://localhost:3001/posts/${id}`, {
        ...post,
        title: values.title,
        content: values.content,
      });
      alert('Post updated successfully!');
      navigate('/view-posts');
    } catch (error) {
      alert('Failed to update post');
    }
  };

  if (!post) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Blog Post</h2>
      <Formik
        initialValues={{ title: post.title, content: post.content }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        <Form className="space-y-4">
          <div>
            <Field
              name="title"
              placeholder="Title"
              className="w-full px-3 py-2 border rounded"
            />
            <ErrorMessage name="title" component="div" className="text-red-500 text-sm" />
          </div>
          <div>
            <Field
              name="content"
              as="textarea"
              placeholder="Content"
              className="w-full px-3 py-2 border rounded h-40"
            />
            <ErrorMessage name="content" component="div" className="text-red-500 text-sm" />
          </div>
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
            Update Post
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default EditPostPage;
