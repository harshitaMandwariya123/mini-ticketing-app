import React, { useState } from 'react';
import TicketForm from './components/TicketForm';
import SearchBar from './components/SearchBar';
import TicketList from './components/TicketList';
import TicketCounter from './components/TicketCounter';

function App() {
  const [tickets, setTickets] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddTicket = (ticket) => {
    setTickets((prev) => [...prev, { ...ticket, id: Date.now(), status: 'open' }]);
  };

  const filteredTickets = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Mini Ticketing App</h1>
      <TicketCounter tickets={tickets} />
      <TicketForm onAddTicket={handleAddTicket} />
      <SearchBar onSearch={setSearchQuery} />
      <TicketList tickets={filteredTickets} />
    </div>
  );
}

export default App;