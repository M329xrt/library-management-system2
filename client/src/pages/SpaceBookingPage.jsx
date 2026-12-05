import { useState } from 'react'

function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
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

    if (form.endTime <= form.startTime) {
      setMessage('End time must be later than start time.')
      return
    }

    setMessage('Your booking request has been recorded for demonstration.')

    setForm({
      space: '',
      date: '',
      startTime: '',
      endTime: '',
    })
  }

  return (
    <main className="mx-auto mt-10 max-w-xl rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="mb-2 text-2xl font-bold">
        Book a Study Space
      </h1>

      <p className="mb-6 text-gray-600">
        Select a space and your preferred booking time.
      </p>

      {message && (
        <p className="mb-4 rounded bg-blue-100 p-3 text-blue-800">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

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
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          required
          className="w-full rounded border p-3"
        />

        <label className="block">
          Start Time
          <input
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded border p-3"
          />
        </label>

        <label className="block">
          End Time
          <input
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded border p-3"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded bg-blue-600 p-3 text-white hover:bg-blue-700"
        >
          Submit Booking Request
        </button>

      </form>
    </main>
  )
}

export default SpaceBookingPage;