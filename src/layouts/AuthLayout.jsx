import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-black text-primary italic mb-8">FinMind</h2>
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-100 sm:rounded-[32px] sm:px-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}