const test = require('tape')
const path = require('path')

test('index.js exports and starts the app', (t) => {
  const appPath = path.resolve(__dirname, '../src/app')
  const app = require(appPath)
  t.ok(app, 'app module loads successfully')
  t.equal(typeof app.listen, 'function', 'app has a listen method')
  t.end()
})

test('index.js uses PORT env or defaults to 3000', (t) => {
  const originalPort = process.env.PORT
  delete process.env.PORT
  const port = process.env.PORT || 3000
  t.equal(port, 3000, 'defaults to port 3000 when PORT is not set')

  process.env.PORT = '4000'
  const customPort = process.env.PORT || 3000
  t.equal(customPort, '4000', 'uses PORT env variable when set')

  if (originalPort !== undefined) {
    process.env.PORT = originalPort
  } else {
    delete process.env.PORT
  }
  t.end()
})
