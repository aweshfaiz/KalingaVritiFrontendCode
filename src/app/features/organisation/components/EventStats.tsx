interface Props {
  event: any
}

export default function EventStats({ event }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-xl border">
        <p className="text-sm text-gray-500">Seats</p>
        <p className="text-lg font-semibold">{event.seats_available}</p>
      </div>

      <div className="bg-white p-4 rounded-xl border">
        <p className="text-sm text-gray-500">Registered</p>
        <p className="text-lg font-semibold">{event.registered_count}</p>
      </div>

      <div className="bg-white p-4 rounded-xl border">
        <p className="text-sm text-gray-500">Status</p>
        <p className="text-lg font-semibold capitalize">{event.status}</p>
      </div>
    </div>
  )
}