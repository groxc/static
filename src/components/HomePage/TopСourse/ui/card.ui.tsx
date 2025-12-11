import Link from 'next/link';
import Image from 'next/image';
import { CARDSDATA, CardsData } from '..';

export function CardsUi() {
  return (
  <div className="container mx-auto px-4 sm:px-6">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {CARDSDATA.map((item: CardsData) => (
          <Link
            key={item.id}
            href={`/course/${item.id}`}
            className="group block"
          >
            <div
              className="
              relative w-full 
              rounded-2xl overflow-hidden shadow-xl
              text-white 
              transform transition-all duration-300 ease-in-out
              group-hover:scale-[1.01] 
              
              // 🛑 КЛЮЧЕВОЕ ИЗМЕНЕНИЕ: Используем пропорции вместо фиксированной высоты
              aspect-788/439 // Задаем точное соотношение сторон 788:439
              flex flex-col justify-end // Располагаем контент снизу
            "
            >
              {/* Фоновое изображение */}
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill // Next.js 13+ использует fill, layout="fill" устарел
                style={{ objectFit: 'cover' }}
                className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Оверлей для затемнения фона */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>

              <div className="relative p-4 sm:p-6 lg:p-8 flex flex-col justify-start h-full">

                {/* Заголовок. Адаптивный размер шрифта */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 sm:mb-4 leading-tight text-white">
                  {item.title}
                </h2>

                {/* Бирка. Адаптивная ширина. */}
                <span
                  className={`
                    inline-block text-center py-1 sm:py-2.5 text-xs sm:text-base 
                    font-semibold rounded-full bg-app-green max-w-[140px] w-full 
                    whitespace-nowrap
                  `}
                >
                  {item.experience}
                </span>

                {/* Количество уроков */}
                <p className="text-base sm:text-xl font-medium text-gray-100 mt-auto pt-4">
                  {item.lissonCount}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
