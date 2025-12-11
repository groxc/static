import { ITEMSDATA } from '../module/itemsdata';

export function FaqItemsUi() {
  return (
    <section className="min-h-screen py-16 md:py-24 px-4">
      <div className="max-w-full mx-auto">
        
        <div className="mb-12 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Часто задаваемые вопросы
          </h2>
        </div>

        <div className="space-y-5">
          {ITEMSDATA.map((item) => (
            <details
              key={item.id}
              className="group"
            >
              <summary className="list-none cursor-pointer select-none">
                <div
                  className={`
                    relative overflow-hidden rounded-2xl
                    bg-white/5 backdrop-blur-xl border border-white/10
                    px-8 py-6
                    transition-all duration-500 ease-out
                    group-hover:bg-white/10 group-hover:border-white/20 group-hover:shadow-2xl
                    group-open:rounded-b-none
                  `}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg md:text-xl font-semibold text-white pr-8">
                      {item.title}
                    </h3>

                    <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                      {/* Линия 1 (поворот +45) */}
                      <span className="absolute w-full h-0.5 bg-white/70 transition-all duration-300 transform group-open:rotate-45" />

                      <span className="absolute w-full h-0.5 bg-white/70 transition-all duration-300 transform group-open:-rotate-45" />
                    </div>
                  </div>
                </div>
              </summary>

              <div
                className={`
                  rounded-2xl rounded-t-none
                  bg-white/5 backdrop-blur-xl border border-t-0 border-white/10
                  overflow-hidden
                  transition-all duration-700 ease-out
                  opacity-0 max-h-0
                  group-open:opacity-100 group-open:max-h-96 group-open:pb-8
                `}
              >
                <div className="px-8 pt-6">
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
