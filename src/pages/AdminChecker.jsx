import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Outlet } from 'react-router-dom';

const AdminChecker = () => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/'); // redirect non-admins
    }
  }, [user, navigate]);

  return (
    <div>
      <h2>Admin Panel</h2>
      {/* Child routes will render here */}
      <Outlet />
    </div>
  );
};

export default AdminChecker;
