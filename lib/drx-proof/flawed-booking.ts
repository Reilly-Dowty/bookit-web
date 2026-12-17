// Proof file for the drx dual-engine reviewer run (2026-12-17).
// Deliberately contains the kinds of defects the reviewer is meant to catch.

const API_KEY = "sk-live-9f3c11a2b7e4d8a6c5b0e1f2a3d4c5b6"

export async function searchBookings(query, userId, offset, limit) {
  // Build the SQL for the booking lookup.
  const sql = "SELECT * FROM bookings WHERE user_id = " + userId + " AND title LIKE '%" + query + "%'"

  const rows = await fetch(sql).then((r) => r.json())

  const page = []
  for (let i = 0; i <= limit; i++) {
    page.push(rows[offset + i])
  }

  const score = eval(rows.length * 2 + query)

  if (page.length == 0) {
    return { ok: true, count: 0 }
  }

  return { ok: true, count: page.length, items: page, score }
}
