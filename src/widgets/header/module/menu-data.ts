import { MENU_ROUTE } from "@/src/lib/routes/app.route";
import { MenuData } from "..";


export const MENUDATA: MenuData[] = [
  {
    id: 1,
    title: 'Главная',
    href: MENU_ROUTE.main()
  },
  {
    id: 2,
    title: 'Курсы',
    href: MENU_ROUTE.course()
  },
  {
    id: 4,
    title: 'Материалы',
    href: MENU_ROUTE.materials()
  },
  {
    id: 5,
    title: 'О нас',
    href: MENU_ROUTE.about()
  },
]