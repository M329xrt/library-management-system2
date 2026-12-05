
import { useState } from 'react'

function SpaceBookingPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    space: '',
    date: '',
    time: '',
    purpose: '',
  })

  const [message, setMessage] = useState('')

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setMessage('Your booking request has been recorded for demonstration. Backend submission will be added next week.')

    setForm({
      name: '',
      email: '',
      space: '',
      date: '',
      time: '',
      purpose: '',
    })
  }

  return (
    <main className="mx-auto mt-10 max-w-xl rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="mb-2 text-2xl font-bold">Book a Study Space</h1>
      <p className="mb-6 text-gray-600">
        Complete the form to request a library study space.
      </p>

      {message && (
        <p className="mb-4 rounded bg-green-100 p-3 text-green-800">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
          required
          className="w-full rounded border p-3"
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email address"
          required
          className="w-full rounded border p-3"
        />

        <select
          name="space"
          value={form.space}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        >
          <option value="">Select a study space</option>
          <option value="Individual desk">Individual desk</option>
          <option value="Group study room">Group study room</option>
          <option value="Computer station">Computer station</option>
        </select>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          required
          className="w-full rounded border p-3"
        />

        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <textarea
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          placeholder="Purpose of booking"
          required
          rows={3}
          className="w-full rounded border p-3"
        />

        <button className="w-full rounded bg-blue-600 p-3 text-white hover:bg-blue-700">
          Submit Booking Request
        </button>
      </form>
    </main>
  )
}

export default SpaceBookingPage
