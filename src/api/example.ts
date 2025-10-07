//
// // Users endpoints
// import {api} from '../index.js';
//
// api.get('/users', (c) => {
//   const users = [
//     {id: 1, name: 'Alice', email: 'alice@example.com'},
//     {id: 2, name: 'Bob', email: 'bob@example.com'},
//   ];
//   return c.json({users});
// });
//
// api.get('/users/:id', (c) => {
//   const id = c.req.param('id');
//   const user = {id: parseInt(id), name: 'Alice', email: 'alice@example.com'};
//   return c.json({user});
// });
//
// api.post('/users', async (c) => {
//   const body = await c.req.json();
//   // In a real app, you'd validate and save to a database
//   return c.json(
//     {
//       message: 'User created',
//       user: {
//         id: 3,
//         ...body,
//       },
//     },
//     201,
//   );
// });
//
// // Posts endpoints
// api.get('/posts', (c) => {
//   const posts = [
//     {id: 1, title: 'First Post', content: 'Hello World'},
//     {id: 2, title: 'Second Post', content: 'Learning Hono'},
//   ];
//   return c.json({posts});
// });
//
// api.get('/posts/:id', (c) => {
//   const id = c.req.param('id');
//   const post = {
//     id: parseInt(id),
//     title: 'Sample Post',
//     content: 'This is a sample post',
//   };
//   return c.json({post});
// });
//
// // Query parameters example
// api.get('/search', (c) => {
//   const query = c.req.query('q');
//   const limit = c.req.query('limit') || '10';
//
//   return c.json({
//     query,
//     limit: parseInt(limit),
//     results: [],
//   });
// });
