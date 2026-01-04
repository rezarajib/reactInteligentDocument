import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import useChat from './hooks/useChat';

function App() {
  const { chatData, messages, setMessages, loading } = useChat();

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-base-100">
      <span className="loading loading-spinner loading-lg text-primary"></span>
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-base-100 overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {/* নিশ্চিত করুন যে chatData এবং documents আছে */}
        <div className="hidden lg:flex flex-col border-r bg-base-200 w-80">
          <Sidebar documents={chatData?.documents || []} />
        </div>
        <main className="flex-1 overflow-hidden">
          {/* এখানে messages এবং setMessages পাঠানো হচ্ছে */}
          <ChatWindow messages={messages || []} setMessages={setMessages} />
        </main>
      </div>
    </div>
  );
}
export default App;