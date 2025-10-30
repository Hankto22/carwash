import { Hono } from 'hono'

const services = new Hono()

services.get('/', (c) => {
  // TODO: Fetch from DB
  const serviceList = [
    { id: 1, name: 'Interior Detailing', price: 'KSh 1500–2500' },
    { id: 2, name: 'Exterior Wash & Polish', price: 'KSh 1000–2000' },
  ]
  return c.json(serviceList)
})

export default services
