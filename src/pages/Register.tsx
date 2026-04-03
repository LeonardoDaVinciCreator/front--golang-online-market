import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Регистрация</h2>
        <p className="text-gray-500">Форма регистрации (заглушка)</p>
        <Link to="/login" className="text-haribo-pink mt-4 block hover:underline">← Назад ко входу</Link>
      </div>
    </div>
  );
}