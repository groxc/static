import { Button } from '@/src/components/ui';
import Link from 'next/link';

export function AuthUi() {
  return (
    <>
      <Link
        href="/auth/register"
        className="
      text-white/70 text-[18px] font-medium hover:text-white transition-colors"
      >
        Регистрация
      </Link>

      <Link href="/auth/login">
        <Button
          variant="bgAppGreen"
          className="
      bg-app-green text-white text-[18px] font-medium rounded-4xl px-6"
        >
          Войти
        </Button>
      </Link>
    </>
  );
}
