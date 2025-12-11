import { Cards } from "..";


export function CoursesUi() {
  return (
    <div className="max-w-[1596px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">

      <h1 className="font-bold mb-10 md:mb-16 lg:mb-28 text-3xl sm:text-4xl lg:text-6xl leading-tight text-white">
        Лучшие курсы по подготовке от <br className="hidden sm:block"/> наших менторов
      </h1>
      
      <Cards />
      
    </div>
  );
}
