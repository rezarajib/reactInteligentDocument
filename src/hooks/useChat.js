import { useState, useEffect } from 'react';
import axios from 'axios';

const useChat = () => {
  const [chatData, setChatData] = useState(null);
  const [messages, setMessages] = useState([]); // চ্যাট মেসেজ আলাদা স্টেট-এ রাখা
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/data.json');
        const data = res.data[0];
        setChatData(data);
        setMessages(data.chat_history); // শুরুতে JSON-এর মেসেজগুলো লোড করা
      } catch (err) {
        console.error("Data Load Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { chatData, messages, setMessages, loading };
};
export default useChat;