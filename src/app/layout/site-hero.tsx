import { Button } from '@/src/components/ui';
import Image from 'next/image';
import { Header } from '@/src/widgets/header';

export function SiteHero() {
  return (
    <section className="relative min-h-screen w-full">
      
      <Image
        src="/Hero1.png"
        alt="Hero Background"
        fill
        style={{ objectFit: 'cover' }}
        priority
        className="hidden md:block" // <--- КЛЮЧЕВОЕ ИЗМЕНЕНИЕ
      />

      {/* 2. Слой-оверлей для контента: занимает всю область секции поверх изображения */}
      {/* ... (остальной код оверлея и контента остается) ... */}
      <div className="absolute inset-0 z-10 flex flex-col">
        {/* Адаптивный контейнер для Header */}
        <div className="max-w-[1596px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <Header />
        </div>

        {/* Контейнер для основного контента */}
        <div className="flex grow justify-start items-center max-w-[1596px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10">
          <div className="text-left p-6 sm:p-8 rounded-lg max-w-5xl">
            {/* ... (Контент) ... */}
            <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-[54px] font-extrabold mb-4 leading-tight">
              Твой персональный путь в IT:
            </h1>
            <p className="text-white text-xl md:text-2xl lg:text-[28px] mb-8">
              Выбери свою специализацию и начни обучение прямо сейчас.
            </p>
            <Button variant="bgAppGreen" size="lg">
              Узнать Больше
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
