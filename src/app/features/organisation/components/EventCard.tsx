interface Props {
  event: any
  orgSlug: string
}

export default function EventCard({ event, orgSlug }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm">
      <h2 className="text-lg font-semibold">{event.title}</h2>
      <p className="text-sm text-gray-500">{event.date}</p>

      <div className="flex gap-4 mt-4">
        <a
          href={`/o/${orgSlug}/events/${event.id}`}
          className="text-blue-600"
        >
          Manage
        </a>
      </div>
    </div>
  )
}