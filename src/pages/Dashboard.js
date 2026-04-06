import React from 'react';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('currentUser'));

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Личный кабинет</h1>
      <h2>Добро пожаловать, {user?.name}!</h2>
      <p>Email: {user?.email}</p>
      <button 
        onClick={() => {
          localStorage.removeItem('currentUser');
          window.location.href = '/login';
        }}
        style={{ padding: '10px 20px', marginTop: '20px' }}
      >
        Выйти
      </button>
    </div>
  );
};

export default Dashboard;