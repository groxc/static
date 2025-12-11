export  const MENU_ROUTE = {
  root: (path: string | "") => path,
  main: () => MENU_ROUTE.root("/"),
  course: () => MENU_ROUTE.root("/courses"),
  materials: () => MENU_ROUTE.root("/materials"),
  about: () => MENU_ROUTE.root("/about") 
};