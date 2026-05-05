interface Props {
  registrations: any[]
}

export default function RegistrationsTable({ registrations }: Props) {
  return (
    <div className="bg-white rounded-2xl border overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="p-4">Name</th>
            <th>Email</th>
            <th>Ticket</th>
            <th>Payment</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="p-4">
                {r.profiles?.display_name}
              </td>
              <td>{r.profiles?.email}</td>
              <td>{r.ticket_type}</td>
              <td>{r.payment_status}</td>
              <td>{r.attendance_status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}