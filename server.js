import jsonServer from 'json-server'
import cors from 'cors'

// Create JSON Server instance
const server = jsonServer.create()
const middlewares = jsonServer.defaults()
const routes = jsonServer.router('db.json')

// Enable CORS so your React app can call this server
server.use(cors())
server.use(middlewares)
server.use(routes)

// Run JSON Server on http://localhost:5000
server.listen(5000, () => {
  console.log('JSON Server running at http://localhost:5000')
})
