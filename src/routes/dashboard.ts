import { Hono } from 'hono'

const dashboard = new Hono()

dashboard.get('/stats', (c) => {
  // TODO: Pull analytics from DB
  return c.json({
    totalBookings: 42,
    peakHours: ['10am', '3pm'],
    topService: 'Interior Detailing',
  })
})

export default dashboard

