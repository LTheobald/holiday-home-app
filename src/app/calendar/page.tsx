'use client'
import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import format from 'date-fns/format'
import parse from 'date-fns/parse'
import startOfWeek from 'date-fns/startOfWeek'
import getDay from 'date-fns/getDay'
import { useEffect, useState } from 'react'

const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales:{} })

type Event = { title: string; start: Date; end: Date }

export default function BookingCalendar() {
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    // TODO: fetch from /api/bookings
  }, [])

  function requestReservation(slot: { start: Date; end: Date }) {
    alert(`Requested ${slot.start.toDateString()} → ${slot.end.toDateString()}`)
    // TODO: POST /api/bookings/request
  }

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 bg-white dark:bg-zinc-900">
      <Calendar localizer={localizer} events={events} startAccessor="start" endAccessor="end" selectable onSelectSlot={requestReservation} style={{ height: 600 }} />
      <p className="mt-3 text-sm opacity-75">Select a free range to request a reservation.</p>
    </div>
  )
}
