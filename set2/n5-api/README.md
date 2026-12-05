# N5: REST-style Books API

A simple REST-style API for **books**, built with Node.js's built-in `http` module.
Data is stored in an array in memory (no database), so it resets whenever the server restarts.

## How to run

```bash
node set2/n5-api/server.js 
```

The server runs at `http://localhost:3000`.

## Book object

```json
{ "id": 1, "title": "What is AI?", "author": "knji 1", "year": 2008 }
```

`title` and `author` are required strings. `year` is an optional number.

## Endpoints

| Method | Endpoint          | What it does                                 | Success status |
|--------|-------------------|----------------------------------------------|----------------|
| GET    | `/api/books`      | Returns all books                            | 200 OK         |
| GET    | `/api/books/:id`  | Returns one book by id                       | 200 OK         |
| POST   | `/api/books`      | Adds a new book from the JSON body           | 201 Created    |
| PUT    | `/api/books/:id`  | Updates an existing book from the JSON body  | 200 OK         |
| DELETE | `/api/books/:id`  | Removes a book                               | 200 OK         |

## Error responses (all JSON)

| Status | When                                                        |
|--------|-------------------------------------------------------------|
| 400    | Invalid JSON, or missing/invalid `title`, `author`, `year`  |
| 404    | Book id does not exist, or the route does not exist         |
| 405    | HTTP method not supported on that endpoint                  |
| 500    | Unexpected server error                                     |

Example 404 body: `{ "message": "Book with id 99 not found" }`

## Example requests (PowerShell)

```powershell
# Get all books
irm http://localhost:3000/api/books | ConvertTo-Json

# Get one book
irm http://localhost:3000/api/books/1 | ConvertTo-Json

# Add a book
irm -Method Post http://localhost:3000/api/books -ContentType "application/json" -Body '{"title":" aI known","author":"knji 4","year":2020}' | ConvertTo-Json

# Update a book
irm -Method Put http://localhost:3000/api/books/1 -ContentType "application/json" -Body '{"title":"Is AI big deal?","author":"knji 1","year":2008}' | ConvertTo-Json

# Delete a book
irm -Method Delete http://localhost:3000/api/books/1 | ConvertTo-Json
```
