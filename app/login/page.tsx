import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In | Sacrament Meeting Planner',
  description: 'Bishopric and leader sign-in to manage sacrament meeting agendas.',
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leader Sign In</h1>
          <p className="mt-1 text-sm text-slate-600">
            Sign in to create or edit sacrament meeting schedules.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}