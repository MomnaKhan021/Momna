"use client";

import { useMemo, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";

/**
 * FullCalendar scheduler: every available consultation slot is a clickable event.
 * Shown in the visitor's local time zone. Desktop: week grid (+ month). Phones: list view.
 */
export default function ConsultCalendar({ slots, selected, onSelect, slotMinutes }) {
  const ref = useRef(null);
  const isPhone = typeof window !== "undefined" && window.innerWidth < 700;

  const events = useMemo(
    () =>
      slots.map((ms) => ({
        id: String(ms),
        title: ms === selected ? "Selected" : "Available",
        start: new Date(ms),
        end: new Date(ms + slotMinutes * 60e3),
        classNames: ms === selected ? ["slot", "slot-selected"] : ["slot"],
      })),
    [slots, selected, slotMinutes]
  );

  const firstLocalHour = slots.length ? new Date(slots[0]).getHours() : 9;
  const scrollTime = `${String(Math.max(0, firstLocalHour - 1)).padStart(2, "0")}:00:00`;

  return (
    <div className="consult-cal">
      <FullCalendar
        ref={ref}
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView={isPhone ? "listWeek" : "timeGridWeek"}
        headerToolbar={
          isPhone
            ? { left: "prev,next", center: "title", right: "today" }
            : { left: "prev,next today", center: "title", right: "timeGridWeek,dayGridMonth" }
        }
        buttonText={{ today: "Today", week: "Week", month: "Month" }}
        events={events}
        eventClick={(info) => {
          info.jsEvent.preventDefault();
          onSelect(info.event.start.getTime());
        }}
        validRange={{ start: new Date() }}
        nowIndicator
        allDaySlot={false}
        slotDuration={`00:${String(slotMinutes).padStart(2, "0")}:00`}
        slotLabelFormat={{ hour: "numeric", minute: "2-digit", hour12: true }}
        eventTimeFormat={{ hour: "numeric", minute: "2-digit", hour12: true }}
        scrollTime={scrollTime}
        height={isPhone ? "auto" : 520}
        expandRows
        firstDay={1}
        eventDisplay="block"
        noEventsText="No available times in this week. Try the next week."
        navLinks={false}
      />
    </div>
  );
}
