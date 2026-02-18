const test = require('tape')
const request = require('supertest')
const app = require('../src/app')

test('GET / returns 200', (t) => {
  request(app)
    .get('/')
    .expect(200, (err) => t.end(err))
})

test('GET /posts returns 200 and all posts', (t) => {
  request(app)
    .get('/posts')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.equal(res.body.length, 100, 'returns 100 posts')
      t.end()
    })
})

test('GET /posts/1 returns a single post', (t) => {
  request(app)
    .get('/posts/1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.id, 1, 'post id is 1')
      t.ok(res.body.title, 'post has a title')
      t.ok(res.body.body, 'post has a body')
      t.equal(res.body.userId, 1, 'post has userId')
      t.end()
    })
})

test('GET /posts/999 returns 404', (t) => {
  request(app)
    .get('/posts/999')
    .expect(404, (err) => t.end(err))
})

test('POST /posts creates a new post', (t) => {
  request(app)
    .post('/posts')
    .send({ title: 'foo', body: 'bar', userId: 1 })
    .expect(201)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(res.body.id, 'created post has an id')
      t.equal(res.body.title, 'foo', 'title matches')
      t.equal(res.body.body, 'bar', 'body matches')
      t.equal(res.body.userId, 1, 'userId matches')
      t.end()
    })
})

test('PUT /posts/1 updates a post', (t) => {
  request(app)
    .put('/posts/1')
    .send({ id: 1, title: 'updated', body: 'updated body', userId: 1 })
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.title, 'updated', 'title is updated')
      t.equal(res.body.body, 'updated body', 'body is updated')
      t.end()
    })
})

test('PATCH /posts/1 partially updates a post', (t) => {
  request(app)
    .patch('/posts/1')
    .send({ title: 'patched' })
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.title, 'patched', 'title is patched')
      t.ok(res.body.body, 'body still exists')
      t.end()
    })
})

test('DELETE /posts/1 deletes a post', (t) => {
  request(app)
    .delete('/posts/1')
    .expect(200, (err) => t.end(err))
})

test('GET /comments returns 200 and all comments', (t) => {
  request(app)
    .get('/comments')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.equal(res.body.length, 500, 'returns 500 comments')
      t.end()
    })
})

test('GET /comments/1 returns a single comment', (t) => {
  request(app)
    .get('/comments/1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.id, 1, 'comment id is 1')
      t.ok(res.body.name, 'comment has a name')
      t.ok(res.body.email, 'comment has an email')
      t.ok(res.body.body, 'comment has a body')
      t.ok(res.body.postId, 'comment has postId')
      t.end()
    })
})

test('GET /comments?postId=1 filters comments by postId', (t) => {
  request(app)
    .get('/comments?postId=1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one comment')
      res.body.forEach((comment) => {
        t.equal(comment.postId, 1, 'comment belongs to postId 1')
      })
      t.end()
    })
})

test('GET /albums returns 200 and all albums', (t) => {
  request(app)
    .get('/albums')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.equal(res.body.length, 100, 'returns 100 albums')
      t.end()
    })
})

test('GET /albums/1 returns a single album', (t) => {
  request(app)
    .get('/albums/1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.id, 1, 'album id is 1')
      t.ok(res.body.title, 'album has a title')
      t.ok(res.body.userId, 'album has userId')
      t.end()
    })
})

test('GET /photos returns 200 and all photos', (t) => {
  request(app)
    .get('/photos')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.equal(res.body.length, 5000, 'returns 5000 photos')
      t.end()
    })
})

test('GET /photos/1 returns a single photo', (t) => {
  request(app)
    .get('/photos/1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.id, 1, 'photo id is 1')
      t.ok(res.body.title, 'photo has a title')
      t.ok(res.body.url, 'photo has a url')
      t.ok(res.body.thumbnailUrl, 'photo has a thumbnailUrl')
      t.ok(res.body.albumId, 'photo has albumId')
      t.end()
    })
})

test('GET /todos returns 200 and all todos', (t) => {
  request(app)
    .get('/todos')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.equal(res.body.length, 200, 'returns 200 todos')
      t.end()
    })
})

test('GET /todos/1 returns a single todo', (t) => {
  request(app)
    .get('/todos/1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.id, 1, 'todo id is 1')
      t.ok(res.body.title, 'todo has a title')
      t.ok(typeof res.body.completed === 'boolean', 'todo has completed boolean')
      t.ok(res.body.userId, 'todo has userId')
      t.end()
    })
})

test('GET /users returns 200 and all users', (t) => {
  request(app)
    .get('/users')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.equal(res.body.length, 10, 'returns 10 users')
      t.end()
    })
})

test('GET /users/1 returns a single user', (t) => {
  request(app)
    .get('/users/1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.equal(res.body.id, 1, 'user id is 1')
      t.ok(res.body.name, 'user has a name')
      t.ok(res.body.username, 'user has a username')
      t.ok(res.body.email, 'user has an email')
      t.end()
    })
})

test('GET /posts?userId=1 filters posts by userId', (t) => {
  request(app)
    .get('/posts?userId=1')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one post')
      res.body.forEach((post) => {
        t.equal(post.userId, 1, 'post belongs to userId 1')
      })
      t.end()
    })
})

test('GET /posts/1/comments returns nested comments for a post', (t) => {
  request(app)
    .get('/posts/1/comments')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one comment')
      res.body.forEach((comment) => {
        t.equal(comment.postId, 1, 'comment belongs to postId 1')
      })
      t.end()
    })
})

test('GET /albums/1/photos returns nested photos for an album', (t) => {
  request(app)
    .get('/albums/1/photos')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one photo')
      res.body.forEach((photo) => {
        t.equal(photo.albumId, 1, 'photo belongs to albumId 1')
      })
      t.end()
    })
})

test('GET /users/1/albums returns nested albums for a user', (t) => {
  request(app)
    .get('/users/1/albums')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one album')
      res.body.forEach((album) => {
        t.equal(album.userId, 1, 'album belongs to userId 1')
      })
      t.end()
    })
})

test('GET /users/1/todos returns nested todos for a user', (t) => {
  request(app)
    .get('/users/1/todos')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one todo')
      res.body.forEach((todo) => {
        t.equal(todo.userId, 1, 'todo belongs to userId 1')
      })
      t.end()
    })
})

test('GET /users/1/posts returns nested posts for a user', (t) => {
  request(app)
    .get('/users/1/posts')
    .expect(200)
    .expect('Content-Type', /json/)
    .end((err, res) => {
      t.error(err)
      t.ok(Array.isArray(res.body), 'response is an array')
      t.ok(res.body.length > 0, 'returns at least one post')
      res.body.forEach((post) => {
        t.equal(post.userId, 1, 'post belongs to userId 1')
      })
      t.end()
    })
})

test('POST /posts concurrency - DB resets between requests', (t) => {
  const max = 10
  t.plan(max * 3)

  for (var i = 0; i < max; i++) {
    request(app)
      .post('/posts')
      .send({ body: 'foo' })
      .expect(201, (err) => {
        t.error(err)
        request(app)
          .get('/posts')
          .expect(200, (err, res) => {
            t.error(err)
            const { length } = res.body
            t.equal(
              length,
              100,
              `more than 100 posts found (${length})`
            )
          })
      })
  }
})
