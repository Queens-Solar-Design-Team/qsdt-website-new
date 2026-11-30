import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";

import themePlugin from "@fullcalendar/react/themes/pulse";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/pulse/theme.css";
import "@fullcalendar/react/themes/pulse/palettes/blue.css";

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  description: string;
  location: string;
}

const events: CalendarEvent[] = [
  {
    id: "1",
    title: "Third General Meeting",
    start: "2026-11-30T19:00:00",
    description: "Hear status updates from project teams and participate in our interactive solar activity",
    location: "BMH 313",
  },
  {
    id: "2",
    title: "Solar Calorimetry Lab Tour",
    start: "2026-11-14",
    description: "Presentation on solar energy, followed by a guided lab tour!",
    location: "McLaughlin Hall, 3rd Floor",
  },
    {
    id: "3",
    title: "Second General Meeting",
    start: "2026-11-09T19:00:00",
    description: "Learn from our project teams as they present their fantastic projects!",
    location: "Kingston Hall Room 301",
  },
];

export default function EventCalendar() {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null,
  );

  const handleEventClick = (info: { event: { id: string } }) => {
    const event = events.find((e) => e.id === info.event.id);

    if (event) {
      setSelectedEvent(event);
    }
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-off-white to-white py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-bold text-dark-navy md:text-5xl">
              Upcoming Events
            </h2>
          </div>
          <div className="rounded-2xl border border-light-navy bg-white p-4 shadow-lg md:p-8">
            <h2 className="mb-4 text-2xl font-bold text-dark-navy">
              Event Calendar
            </h2>
            <FullCalendar
              plugins={[themePlugin, dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth,dayGridWeek,dayGridDay",
              }}
              events={events}
              eventClick={handleEventClick}
              height="auto"
              aspectRatio={1.8}
            />

            {selectedEvent && (
              <div
                className="popup-overlay"
                onClick={() => setSelectedEvent(null)}
              >
                <div
                  className="event-popup"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button onClick={() => setSelectedEvent(null)}>×</button>

                  <h2>{selectedEvent.title}</h2>
                  <p>{selectedEvent.description}</p>
                  <p>Location: {selectedEvent.location}</p>
                  <p>Date: {selectedEvent.start}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
