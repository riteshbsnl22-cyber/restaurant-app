import React from "react";

const hours = [
  { day: "MONDAY", closed: true },
  { day: "TUESDAY", open: 11, close: 22 },
  { day: "WEDNESDAY", open: 11, close: 22 },
  { day: "THURSDAY", open: 11, close: 22 },
  { day: "FRIDAY", open: 11, close: 22 },
  { day: "SATURDAY", open: 11, close: 22 },
  { day: "SUNDAY", open: 12, close: 20 },
];

export default function WorkingHours() {
  return (
    <section className="panel">
      <h2>Our Hours</h2>
      <div className="hours-grid">
        {hours.map((h) => (
          <div className="hour" key={h.day}>
            <h5>{h.day}</h5>
            {h.closed ? (
              <p><b>CLOSED</b></p>
            ) : (
              <>
                <p><b>Open:</b> {h.open}</p>
                <p><b>Closed:</b> {h.close}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
