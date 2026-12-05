/*
Name: Kenjimor Celestino
Section: IV-BSIT B
Activity: N5: REST-style API
Date: 12-05-2026
-jjjk
*/

//node set2/n5-api/server.js
const http = require("http");

const PORT = process.env.PORT || 3000;

// Sample data (at least three items)
let books = [
  { id: 1, title: "What is AI?", author: "knji 1", year: 2008 },
  { id: 2, title: "The Programmer in ELEC 3", author: "knji 2", year: 2005 },
  { id: 3, title: "The last code.", author: "knji 3", year: 2026 },
];
let nextId = 4;

// Send a JSON response with a status code
function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// Read the request body and parse it as JSON
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

// A book needs a non-empty title and author; year (optional) must be a number
function validateBook(data) {
  if (typeof data.title !== "string" || data.title.trim() === "") {
    return "title is required and must be a non-empty string";
  }
  if (typeof data.author !== "string" || data.author.trim() === "") {
    return "author is required and must be a non-empty string";
  }
  if (data.year !== undefined && typeof data.year !== "number") {
    return "year must be a number";
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const path = req.url.split("?")[0].replace(/\/+$/, ""); // strip query and trailing slash
  const parts = path.split("/").filter(Boolean); // e.g. ["api", "books", "2"]

  // Only /api/books and /api/books/:id exist
  if (parts[0] !== "api" || parts[1] !== "books" || parts.length > 3) {
    return sendJson(res, 404, { message: "Route not found" });
  }

  const hasId = parts.length === 3;
  const id = hasId ? Number(parts[2]) : null;

  try {
    // ---------- Collection: /api/books ----------
    if (!hasId) {
      if (method === "GET") {
        return sendJson(res, 200, books);
      }

      if (method === "POST") {
        const data = await readJsonBody(req);
        const error = validateBook(data);
        if (error) return sendJson(res, 400, { message: error });

        const newBook = {
          id: nextId++,
          title: data.title.trim(),
          author: data.author.trim(),
          year: data.year ?? null,
        };
        books.push(newBook);
        return sendJson(res, 201, newBook);
      }

      return sendJson(res, 405, { message: `Method ${method} not allowed on /api/books` });
    }

    // ---------- Single item: /api/books/:id ----------
    const book = books.find((b) => b.id === id);

    if (!["GET", "PUT", "DELETE"].includes(method)) {
      return sendJson(res, 405, { message: `Method ${method} not allowed on /api/books/:id` });
    }

    if (!book) {
      return sendJson(res, 404, { message: `Book with id ${parts[2]} not found` });
    }

    if (method === "GET") {
      return sendJson(res, 200, book);
    }

    if (method === "PUT") {
      const data = await readJsonBody(req);
      const error = validateBook(data);
      if (error) return sendJson(res, 400, { message: error });

      book.title = data.title.trim();
      book.author = data.author.trim();
      book.year = data.year ?? null;
      return sendJson(res, 200, book);
    }

    if (method === "DELETE") {
      books = books.filter((b) => b.id !== id);
      return sendJson(res, 200, { message: "Book deleted", book });
    }
  } catch (err) {
    if (err.message === "Invalid JSON body") {
      return sendJson(res, 400, { message: err.message });
    }
    return sendJson(res, 500, { message: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Books API running at http://localhost:${PORT}/api/books`);
});