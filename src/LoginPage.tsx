import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { login } from '../src/app/authslice';

import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (values: { username: string; password: string }) => {
    try {
      const response = await axios.get('http://localhost:3001/users', {
        params: {
          username: values.username,
          password: values.password,
        },
      });

      if (response.data.length > 0) {
        const user = response.data[0];
        dispatch(login({
          id:user.id, 
          username: user.username,
           token: 'mock-token',
          role:user.role }));
        alert('Login successful');

    //     navigate('/create-post');
    //   } else {
    //     alert('Invalid credentials');
    //   }
    // } catch (error) {
    //   alert('Login failed');
    


        if (user.role === 'blogger') {
        //   navigate('/create-post');
        // } else {
          navigate('/view-posts');
        }

      } else {
        alert('Invalid credentials');
      }
    } catch (error) {
      alert('Login failed');
    }

    
  };

  const validationSchema = Yup.object({
    username: Yup.string().required('Username is required'),
    password: Yup.string().required('Password is required'),
  });

  return (
     <>
    <h2 className="text-2xl font-bold mb-4">Micro Blogging app</h2>
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      
      <h2 className="text-2xl font-bold mb-4">Welcome</h2>
      <Formik
        initialValues={{ username: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={handleLogin}
      >
        <Form className="space-y-4">
          <div>
            
            <Field
              name="username"
              placeholder="Username"
              className="w-full px-3 py-2 border rounded"
            />
            <ErrorMessage name="username" component="div" className="text-red-500 text-sm" />
          </div>
          <div>
            <Field
              name="password"
              type="password"
              placeholder="Password"
              className="w-full px-3 py-2 border rounded"
            />
            <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
          </div>
          <button type="submit" className="w-full bg-green-500 text-white py-2 rounded">
            Login
          </button>
        </Form>
      </Formik>
    </div>
    </>
  );
};

export default LoginPage;
