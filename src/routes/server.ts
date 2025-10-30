import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'
import bookingRoutes from './routes/booking'
import servicesRoutes from './routes/services'
import dashboardRoutes from './routes/dashboard'

const app = new Hono()

// Serve static frontend
app.use('*', serveStatic({ root: './public' }))

// Modular API routes
app.route('/api/booking', bookingRoutes)
app.route('/api/services', servicesRoutes)
app.route('/api/dashboard', dashboardRoutes)

serve(app)
