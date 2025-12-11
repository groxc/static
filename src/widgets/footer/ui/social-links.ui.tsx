import Link from "next/link";
import { FaTelegram, FaVk } from "react-icons/fa";

interface Props {
  title: string;
}

export function SocialLinksUi({ title }: Props) {
  return (
    <div className="md:border-l md:border-white/30 md:pl-10">
      <h4 className="text-lg font-semibold mb-4 text-white">{title}</h4>
      <div className="flex space-x-4">
        <Link href="#">

         <FaVk 
         size={28}
         color="#4A75A7"
         />

        </Link>

        <Link href="#">
        
          <FaTelegram 
          size={28}
          color="#0088cc"
          />

        </Link>
      </div>
    </div>
  );
}
