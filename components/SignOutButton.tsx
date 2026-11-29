import { signOutAction } from '@/lib/auth-actions';

export default function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-950 transition-colors cursor-pointer"
      >
        Sign Out
      </button>
    </form>
  );
}