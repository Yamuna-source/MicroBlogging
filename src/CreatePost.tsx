import React, { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../src/app/store'; 




const CreatePostPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/view-posts');
    }
  }, [user, navigate]);

  const initialValues = {
    title: '',
    content: '',
  };

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    content: Yup.string().required('Content is required'),
  });

  const handleSubmit = async (values: typeof initialValues) => {
  if (!user) {
    alert('User not authenticated');
    navigate('/login');
    return;
  }

  try {
    await axios.post('http://localhost:3001/posts', {
      ...values,
      // author: user.username,
      author:{
        
          id: user.id,
         username: user.username


      },

      createdAt: new Date().toISOString(),
    });
    alert('Post created successfully!');
    navigate('/view-posts');
  } catch (error) {
    alert('Failed to create post');
  }


  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Create New Blog</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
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
          <button type="submit" className="w-full bg-green-500 text-white py-2 rounded">
            Submit Post
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default CreatePostPage;
