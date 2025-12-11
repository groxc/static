'use client'; 

import Link from 'next/link';

/**
 * Статический компонент, отображающий кнопки Вход и Регистрация.
 * Предназначен для использования, когда пользователь не авторизован.
 */
export function AuthStaticButtons() {
  return (
    <div className="flex items-center space-x-3">
      {/* 1. Ссылка/Кнопка Регистрация */}
      <Link
        href="/register"
        // Используем темный цвет текста (например, white или light-gray), 
        // чтобы он был виден на фоне, как на вашем изображении.
        className="px-4 py-2 text-white text-lg font-medium transition-colors hover:text-gray-300"
      >
        Регистрация
      </Link>
      
      {/* 2. Ссылка/Кнопка Вход (зеленая и закругленная) */}
      <Link
        href="/login"
        // Стиль, имитирующий изображение: округление (rounded-full), 
        // зеленый фон и темный текст.
        className="px-6 py-2 bg-[#6cb82d] hover:bg-[#5a9c27] text-black text-lg font-bold rounded-full transition-colors duration-200 shadow-md"
      >
        Вход
      </Link>
    </div>
  );
}