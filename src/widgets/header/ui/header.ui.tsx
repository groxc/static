import { Logo, Navbar, Account } from '..';

export function HeaderUi() {
  return (
    <header className="absolute top-0 left-0 w-full z-10 border-b border-white/30" >
      <div className="container mx-auto  h-[120px]">
        <div className="flex justify-between items-center h-full">
          <Logo />
          <Navbar />
          <Account />
        </div>
      </div>
    </header>
  );
}
