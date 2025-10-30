import { Hono } from 'hono'

const booking = new Hono()

booking.post('/', async (c) => {
  const body = await c.req.json()
  // TODO: Save booking to DB
  console.log('Booking received:', body)
  return c.json({ success: true, message: 'Booking confirmed!' })
})

export default booking
