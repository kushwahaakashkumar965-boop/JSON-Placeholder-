const test = require('tape')
const path = require('path')

test('data.json exists and is valid JSON', (t) => {
  const data = require('../data.json')
  t.ok(data, 'data.json loads successfully')
  t.equal(typeof data, 'object', 'data.json is an object')
  t.end()
})

test('data.json contains all expected resource keys', (t) => {
  const data = require('../data.json')
  const expectedKeys = ['posts', 'comments', 'albums', 'photos', 'users', 'todos']
  expectedKeys.forEach((key) => {
    t.ok(data[key], `data.json has "${key}" key`)
    t.ok(Array.isArray(data[key]), `"${key}" is an array`)
  })
  t.end()
})

test('data.json posts have correct structure and count', (t) => {
  const data = require('../data.json')
  t.equal(data.posts.length, 100, 'there are 100 posts')
  const post = data.posts[0]
  t.ok(post.id, 'post has id')
  t.ok(post.title, 'post has title')
  t.ok(post.body, 'post has body')
  t.ok(post.userId, 'post has userId')
  t.end()
})

test('data.json comments have correct structure and count', (t) => {
  const data = require('../data.json')
  t.equal(data.comments.length, 500, 'there are 500 comments')
  const comment = data.comments[0]
  t.ok(comment.id, 'comment has id')
  t.ok(comment.name, 'comment has name')
  t.ok(comment.email, 'comment has email')
  t.ok(comment.body, 'comment has body')
  t.ok(comment.postId, 'comment has postId')
  t.end()
})

test('data.json albums have correct structure and count', (t) => {
  const data = require('../data.json')
  t.equal(data.albums.length, 100, 'there are 100 albums')
  const album = data.albums[0]
  t.ok(album.id, 'album has id')
  t.ok(album.title, 'album has title')
  t.ok(album.userId, 'album has userId')
  t.end()
})

test('data.json photos have correct structure and count', (t) => {
  const data = require('../data.json')
  t.equal(data.photos.length, 5000, 'there are 5000 photos')
  const photo = data.photos[0]
  t.ok(photo.id, 'photo has id')
  t.ok(photo.title, 'photo has title')
  t.ok(photo.url, 'photo has url')
  t.ok(photo.thumbnailUrl, 'photo has thumbnailUrl')
  t.ok(photo.albumId, 'photo has albumId')
  t.end()
})

test('data.json users have correct structure and count', (t) => {
  const data = require('../data.json')
  t.equal(data.users.length, 10, 'there are 10 users')
  const user = data.users[0]
  t.ok(user.id, 'user has id')
  t.ok(user.name, 'user has name')
  t.ok(user.username, 'user has username')
  t.ok(user.email, 'user has email')
  t.ok(user.address, 'user has address')
  t.ok(user.phone, 'user has phone')
  t.ok(user.website, 'user has website')
  t.ok(user.company, 'user has company')
  t.end()
})

test('data.json todos have correct structure and count', (t) => {
  const data = require('../data.json')
  t.equal(data.todos.length, 200, 'there are 200 todos')
  const todo = data.todos[0]
  t.ok(todo.id, 'todo has id')
  t.ok(todo.title, 'todo has title')
  t.equal(typeof todo.completed, 'boolean', 'todo completed is boolean')
  t.ok(todo.userId, 'todo has userId')
  t.end()
})

test('data.json user address has geo coordinates', (t) => {
  const data = require('../data.json')
  const user = data.users[0]
  t.ok(user.address.street, 'address has street')
  t.ok(user.address.suite, 'address has suite')
  t.ok(user.address.city, 'address has city')
  t.ok(user.address.zipcode, 'address has zipcode')
  t.ok(user.address.geo, 'address has geo')
  t.ok(user.address.geo.lat, 'geo has lat')
  t.ok(user.address.geo.lng, 'geo has lng')
  t.end()
})

test('data.json user company has correct fields', (t) => {
  const data = require('../data.json')
  const user = data.users[0]
  t.ok(user.company.name, 'company has name')
  t.ok(user.company.catchPhrase, 'company has catchPhrase')
  t.ok(user.company.bs, 'company has bs')
  t.end()
})

test('data.json posts belong to valid users', (t) => {
  const data = require('../data.json')
  const userIds = data.users.map((u) => u.id)
  data.posts.forEach((post) => {
    t.ok(userIds.includes(post.userId), `post ${post.id} has valid userId ${post.userId}`)
  })
  t.end()
})

test('data.json comments belong to valid posts', (t) => {
  const data = require('../data.json')
  const postIds = data.posts.map((p) => p.id)
  data.comments.forEach((comment) => {
    t.ok(postIds.includes(comment.postId), `comment ${comment.id} has valid postId ${comment.postId}`)
  })
  t.end()
})

test('data.json albums belong to valid users', (t) => {
  const data = require('../data.json')
  const userIds = data.users.map((u) => u.id)
  data.albums.forEach((album) => {
    t.ok(userIds.includes(album.userId), `album ${album.id} has valid userId ${album.userId}`)
  })
  t.end()
})

test('data.json photos belong to valid albums', (t) => {
  const data = require('../data.json')
  const albumIds = data.albums.map((a) => a.id)
  data.photos.forEach((photo) => {
    t.ok(albumIds.includes(photo.albumId), `photo ${photo.id} has valid albumId ${photo.albumId}`)
  })
  t.end()
})

test('data.json todos belong to valid users', (t) => {
  const data = require('../data.json')
  const userIds = data.users.map((u) => u.id)
  data.todos.forEach((todo) => {
    t.ok(userIds.includes(todo.userId), `todo ${todo.id} has valid userId ${todo.userId}`)
  })
  t.end()
})
