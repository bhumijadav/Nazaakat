export function AdminCustomersTab({ active, customers }) {
  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-customers">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Joined</th>
          </tr>
        </thead>
        <tbody id="customersBody">
          {customers.map((c) => (
            <tr key={c.id}>
              <td data-label="Name">{c.name}</td>
              <td data-label="Email">{c.email}</td>
              <td data-label="Phone">{c.phone || '—'}</td>
              <td data-label="Joined">
                {new Date(c.created_at).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {customers.length === 0 && (
        <div className="empty-state" id="customersEmpty">
          No customers have registered yet.
        </div>
      )}
    </div>
  );
}
