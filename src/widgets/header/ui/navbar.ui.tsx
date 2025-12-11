import Link from 'next/link';
import { MENUDATA, type MenuData } from '..';

export function NavbarUi() {
  return (
    <nav className="hidden md:flex space-x-8">
      {MENUDATA.map((item: MenuData) => (
        <Link
          key={item.id}
          href={item.href}
          className="
    text-white text-xl font-bold relative
    after:content-[''] after:absolute after:left-0 after:-bottom-1
    after:w-0 after:h-0.5 after:bg-app-green
    after:transition-all after:duration-300
    hover:after:w-full
  "
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}
