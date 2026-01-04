import { Bot, User } from 'lucide-react';

export default function Navbar() {
  return (
    <div className="navbar bg-base-100 border-b px-6 shadow-sm">
      <div className="flex-1 gap-2">
        <div className="p-2 bg-primary rounded-lg text-primary-content">
          <Bot size={24} />
        </div>
        <a className="text-xl font-bold tracking-tight">DocuMind <span className="text-primary">AI</span></a>
      </div>
      <div className="flex-none gap-2">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full bg-neutral text-neutral-content flex items-center justify-center">
               <User size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}