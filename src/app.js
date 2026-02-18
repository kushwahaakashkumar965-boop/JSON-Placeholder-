const jsonServer = require('json-server')
const data = require('../data.json')

const serializedData = JSON.stringify(data)

const app = jsonServer.create()
const router = jsonServer.router(JSON.parse(serializedData), { _isFake: true })

app.use((req, res, next) => {
  if (req.path === '/') return next()
  router.db.setState(JSON.parse(serializedData))
  next()
})

app.use(jsonServer.defaults({
  logger: process.env.NODE_ENV !== 'production'
}))

app.use(router)

module.exports = app
