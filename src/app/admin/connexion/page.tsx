import type { Metadata } from 'next';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/admin/ui/LoginForm';
import { order } from '@/admin/ui/rise';
import { getUser } from '@/server/auth';

export const metadata: Metadata = { title: 'Connexion' };

export default async function LoginPage() {
  if (await getUser()) redirect('/admin');
  return (
    <main className="min-h-svh bg-petrol bg-grid flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Image src="/koora_logo_horizontal.png" alt="Koora Digital" width={449} height={132} priority className="rise h-14 w-auto mx-auto mb-8" />
        <div style={order(2)} className="rise bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <h1 className="text-2xl text-petrol mb-2">Espace de gestion</h1>
          <p className="mb-6">Connectez-vous pour modifier votre site.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
