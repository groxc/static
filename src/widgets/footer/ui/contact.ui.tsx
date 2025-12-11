interface Props {
  title: string;
}

export function ContactUi({ title }: Props) {
  return (
    <div className="md:border-l md:border-white/30 md:pl-10">
      <h4 className="text-lg font-semibold mb-4 text-white">{title}</h4>
      <div className="flex flex-col space-y-2 text-gray-400 text-base">
        <p>8 999 777 555 22</p>
        <p>admin@mail.com</p>
      </div>
    </div>
  );
}
