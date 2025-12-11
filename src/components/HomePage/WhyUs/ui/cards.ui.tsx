import { CardData, CARDSDATA } from '..';
import Image from 'next/image'


export function CardsUi() {
  return (
  <div className="flex flex-col md:flex-row gap-8 justify-between">
      {CARDSDATA.map((item: CardData, index: number) => (
        // Карточка
        <div
          key={index}
          className={`
            rounded-xl bg-app-white shadow-lg p-6 sm:p-8 
            flex flex-col items-center text-center
            // 🛑 КЛЮЧЕВОЕ ИЗМЕНЕНИЕ
            w-full md:flex-1 md:max-w-none // Занимает всю ширину на мобильных, равномерно распределяется на десктопе
            // Убрали h-[675px] для гибкой высоты
          `}
        >
          <div className="mb-6 w-full max-w-[200px] sm:max-w-[250px] mx-auto">

            <Image 
              src={item.imageUrl} 
              alt={item.title} 
              width={250} 
              height={250} 
              className="w-full h-auto" // Гарантируем, что Next/Image масштабируется
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            {item.title}
          </h3>

          <p className="text-lg sm:text-xl font-medium text-gray-600 grow">
            {item.description}
          </p>
          
        </div>
      ))}
    </div>
  );
}
