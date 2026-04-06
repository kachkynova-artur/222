import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === form.email && u.password === form.password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      alert(`Добро пожаловать, ${user.name}!`);
      navigate('/dashboard');
    } else {
      alert("Неверный email или пароль!");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', textAlign: 'center' }}>
      <h2>Вход</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={form.email} 
          onChange={handleChange} 
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
          required 
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Пароль" 
          value={form.password} 
          onChange={handleChange} 
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
          required 
        />
        <button type="submit" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
          Войти
        </button>
      </form>
      <p>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
    </div>
  );
};

export default Login;