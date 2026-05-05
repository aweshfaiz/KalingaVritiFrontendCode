'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function EventForm({ orgSlug }: { orgSlug: string }) {
  const supabase = createClient()
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [seats, setSeats] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Get org id
    const { data: org } = await supabase
      .from('organizations')
      .select('id')
      .eq('slug', orgSlug)
      .single()

    if (!org) return

    await supabase.from('events').insert({
      org_id: org.id,
      title,
      date,
      seats_available: Number(seats),
      status: 'open',
    })

    router.push(`/o/${orgSlug}/events`)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="border p-3 w-full rounded-xl"
        placeholder="Event Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        className="border p-3 w-full rounded-xl"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="number"
        className="border p-3 w-full rounded-xl"
        placeholder="Seats Available"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
      />

      <button className="bg-red-600 text-white px-6 py-3 rounded-xl">
        Create Event
      </button>
    </form>
  )
}

