function TicketItem({ ticket }) {
  const { title, description, priority } = ticket;

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '0.5rem' }}>
      <h3>{title} ({priority})</h3>
      <p>{description.slice(0, 100)}...</p>
    </div>
  );
}

export default TicketItem;
