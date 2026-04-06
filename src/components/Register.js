import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Простая валидация
    if (!form.name || !form.email || !form.password) {
      alert("Заполните все поля!");
      return;
    }

    // Сохраняем пользователя в localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const newUser = { 
      id: Date.now(), 
      name: form.name, 
      email: form.email, 
      password: form.password 
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert("Регистрация успешна! Теперь войдите.");
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', textAlign: 'center' }}>
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Имя" 
          value={form.name} 
          onChange={handleChange} 
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
          required 
        />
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
          Зарегистрироваться
        </button>
      </form>
      <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
    </div>
  );
};

export default Register;