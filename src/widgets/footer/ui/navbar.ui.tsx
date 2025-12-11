import Link from 'next/link';
import { MenuData, MENUDATA } from '../../header';

interface Props {
  title: string
}

export function NavbarUi ({ title }: Props) {
  return (
    <div className="md:border-l md:border-white/30 md:pl-10">
      <h4 className="text-lg font-semibold mb-4 text-white">{title}</h4>
      <nav className="flex flex-col space-y-2 text-gray-400 text-base">
        {MENUDATA.map((item: MenuData) => (
          <Link key={item.id} href={item.href} className="">
            {item.title}
          </Link>
        ))}
      </nav>
    </div>
  );
}
