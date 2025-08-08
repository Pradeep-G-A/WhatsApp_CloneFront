import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ChatList from './Components/ChatList';
import ChatWindow from './Components/ChatWindow';

const API_BASE = 'https://whatsapp-clone-gafn.onrender.com';

function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedWaId, setSelectedWaId] = useState(null);

  useEffect(() => {
  async function fetchConversations() {
    const res = await axios.get(`${API_BASE}/conversations`);
    setConversations(res.data);
  }
  fetchConversations();
}, []); // Runs once on mount, no selectedWaId dependency

useEffect(() => {
  if (!selectedWaId && conversations.length > 0) {
    setSelectedWaId(conversations[0]._id);
  }
}, [conversations, selectedWaId]);


  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <ChatList conversations={conversations} selectedWaId={selectedWaId} onSelect={setSelectedWaId} />
      {selectedWaId && <ChatWindow wa_id={selectedWaId} apiBase={API_BASE} />}
    </div>
  );
}

export default App;
