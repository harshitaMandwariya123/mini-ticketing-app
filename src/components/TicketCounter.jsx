function TicketCounter({ tickets = [] }) {
  const openCount = tickets.filter(ticket => ticket.status === 'open').length;
  return <div>You have {openCount} open ticket{openCount !== 1 ? 's' : ''}</div>;
}

export default TicketCounter;
