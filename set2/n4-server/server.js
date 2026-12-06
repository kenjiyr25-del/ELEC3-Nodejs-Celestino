/*
Name: Kenjimor Celestino
Section: IV-BSIT B
Activity: N4 - Simple Node.js Server
Date: 12-06-2026
-jjjk
*/

//node set2/n4-server/server.js
const http = require('http');

const PORT = 8000;

// Makes the function in this format simple html format
function send(res, statusCode, html) {
  res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

const server = http.createServer((req, res) => {
  // Ignore any extension in the URL path
  const path = req.url.split('?')[0];

  if (path === '/') {
    send(res, 200, `
      <h1>Welcome to my server^^</h1>
      <p>Name: Kenjimor Celestino</p>
      <p>Section: IV-BSIT B</p>
    `);
  } 
  
  else if (path === '/about'|| path === '/about/') {
    send(res, 200, `
      <h1>About Me</h1>
      <p>I am a fourth-year BSIT student. Im learning backend development with Node.js.
      I also use Traversy Media on YouTube as one of my learning resources. </p>
    `);
  } 
  
  else if (path === '/contact'|| path === '/contact/') {
    send(res, 200, `
      <h1>Contact</h1>
      <p>Email: kenjiyr26@gmail.com</p>
      <p>GitHub: <a href="https://github.com/kenjiyr25-del" target="_blank">github.com/kenjiyr25-del</a></p>
    `);
  } 
  
  else {
    send(res, 404, `
      <h1>404</h1>
      <p>Page not found</p>
    `);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});