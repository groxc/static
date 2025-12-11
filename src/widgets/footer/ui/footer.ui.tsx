import { Logo } from "../../header";
import { Contact, Navbar, SocialLinks } from "..";

export function FooterUi() {
  return ( 
    <footer className="bg-bg-footere text-white py-10 md:py-16 lg:py-20">
            
        <div className="max-w-[1596px]  mx-auto px-4 sm:px-6 lg:px-8">
                
            <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-0">
                    
                <div className="flex items-center justify-center">
                    <Logo />
                </div>
                    
                <Navbar title="Навигация" />

                <Contact title="Контакты" />
                    
                <SocialLinks title="Социальные сети" />

            </div>
                
        </div>

    </footer>
  )
}