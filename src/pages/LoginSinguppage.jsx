import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import '../css/loginsing.css';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation, useSignupMutation } from '../../RTK/service/Userservice';
import { loginSuccess } from '../slice/authSlice';

const LoginSinguppage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading: isLoginLoading, error: loginError }] = useLoginMutation();
  const [signup, { isLoading: isSignupLoading, error: signupError }] = useSignupMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    reset();
  };

  const onSubmit = async (data) => {
    try {
      if (isLogin) {
        const response = await login(data).unwrap();
        // ✅ Save to Redux + localStorage
        dispatch(loginSuccess(response));
        navigate('/');
      } else {
        const response = await signup(data).unwrap();
        // ✅ Save to Redux + localStorage
        dispatch(loginSuccess(response));
        navigate('/');
      }
    } catch (error) {
      console.error('❌ Auth error:', error);
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'Login' : 'Signup'}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <p className="error">{errors.name.message}</p>}
          </>
        )}

        <input
          type="email"
          placeholder="Email"
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 6, message: 'Minimum 6 characters' },
          })}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        {!isLogin && (
          <>
            <select {...register('role', { required: 'Role is required' })}>
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="member">Member</option>
            </select>
            {errors.role && <p className="error">{errors.role.message}</p>}
          </>
        )}

        <button type="submit" disabled={isLoginLoading || isSignupLoading}>
          {isLogin
            ? isLoginLoading
              ? 'Logging in...'
              : 'Login'
            : isSignupLoading
            ? 'Signing up...'
            : 'Signup'}
        </button>
      </form>

      {(loginError || signupError) && (
        <p className="error">
          {loginError?.data?.message || signupError?.data?.message || 'Something went wrong'}
        </p>
      )}

      <p onClick={toggleForm} className="toggle-link">
        {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
      </p>
    </div>
  );
};

export default LoginSinguppage;
