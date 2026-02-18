const test = require('tape')
const path = require('path')
const fs = require('fs')

const publicDir = path.join(__dirname, '..', 'public')

test('build.js generates public/index.html', (t) => {
  const filePath = path.join(publicDir, 'index.html')
  t.ok(fs.existsSync(filePath), 'public/index.html exists')
  const content = fs.readFileSync(filePath, 'utf-8')
  t.ok(content.includes('<!DOCTYPE html>'), 'index.html contains DOCTYPE')
  t.ok(content.includes('JSONPlaceholder'), 'index.html contains JSONPlaceholder title')
  t.ok(content.includes('<header>'), 'index.html contains header from layout')
  t.ok(content.includes('<footer>'), 'index.html contains footer from layout')
  t.ok(content.includes('Fake Online REST API'), 'index.html contains intro text')
  t.end()
})

test('build.js generates public/guide.html', (t) => {
  const filePath = path.join(publicDir, 'guide.html')
  t.ok(fs.existsSync(filePath), 'public/guide.html exists')
  const content = fs.readFileSync(filePath, 'utf-8')
  t.ok(content.includes('<!DOCTYPE html>'), 'guide.html contains DOCTYPE')
  t.ok(content.includes('Guide'), 'guide.html contains Guide heading')
  t.ok(content.includes('<header>'), 'guide.html contains header from layout')
  t.ok(content.includes('<footer>'), 'guide.html contains footer from layout')
  t.end()
})

test('templates/layout.html exists and has placeholder', (t) => {
  const filePath = path.join(__dirname, '..', 'templates', 'layout.html')
  t.ok(fs.existsSync(filePath), 'layout.html template exists')
  const content = fs.readFileSync(filePath, 'utf-8')
  t.ok(content.includes('{content}'), 'layout has {content} placeholder')
  t.end()
})

test('templates/index.html exists', (t) => {
  const filePath = path.join(__dirname, '..', 'templates', 'index.html')
  t.ok(fs.existsSync(filePath), 'index.html template exists')
  const content = fs.readFileSync(filePath, 'utf-8')
  t.ok(content.includes('JSONPlaceholder'), 'template contains JSONPlaceholder')
  t.end()
})

test('templates/GUIDE.md exists', (t) => {
  const filePath = path.join(__dirname, '..', 'templates', 'GUIDE.md')
  t.ok(fs.existsSync(filePath), 'GUIDE.md template exists')
  const content = fs.readFileSync(filePath, 'utf-8')
  t.ok(content.includes('## Guide'), 'GUIDE.md has Guide heading')
  t.ok(content.includes('Get a resource'), 'GUIDE.md has Get a resource section')
  t.ok(content.includes('List all resources'), 'GUIDE.md has List all resources section')
  t.ok(content.includes('Create a resource'), 'GUIDE.md has Create a resource section')
  t.ok(content.includes('Update a resource'), 'GUIDE.md has Update a resource section')
  t.ok(content.includes('Delete a resource'), 'GUIDE.md has Delete a resource section')
  t.ok(content.includes('Filter resources'), 'GUIDE.md has Filter resources section')
  t.ok(content.includes('Nested resources'), 'GUIDE.md has Nested resources section')
  t.end()
})

test('public/style.css exists', (t) => {
  const filePath = path.join(publicDir, 'style.css')
  t.ok(fs.existsSync(filePath), 'public/style.css exists')
  t.end()
})

test('public/favicon.ico exists', (t) => {
  const filePath = path.join(publicDir, 'favicon.ico')
  t.ok(fs.existsSync(filePath), 'public/favicon.ico exists')
  t.end()
})
