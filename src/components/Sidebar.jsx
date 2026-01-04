import { FileText, Plus, LayoutDashboard } from 'lucide-react';

export default function Sidebar({ documents }) {
  return (
    <div className="flex flex-col h-full bg-base-200 w-80 border-r border-base-300">
      <div className="p-4">
        <button className="btn btn-primary btn-block gap-2 shadow-md">
          <Plus size={20} /> New Chat
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-2">
        <h3 className="text-xs font-bold text-base-content/50 mb-4 flex items-center gap-2">
          <LayoutDashboard size={14} /> RECENT DOCUMENTS
        </h3>
        <ul className="menu menu-md p-0 gap-1">
          {documents?.map((doc) => (
            <li key={doc.id}>
              <a className="flex items-center gap-3 rounded-xl hover:bg-base-300 transition-all">
                <FileText size={18} className="text-primary" />
                <span className="truncate text-sm font-medium">{doc.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}