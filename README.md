# ELEC 3 - Node.js

**Name:** Kenjimor Celestino

**Section:** IV-BSIT B

**Course:** ELEC 3 - Node.js

## Activities

| Set | Activity | Description | Folder |
|---|---|---|---|
| 1 | N1 | Project setup with npm init, packages, and a start script | [set1/n1-setup](set1/n1-setup) |
| 1 | N2 | Command-line calculator split into custom modules | [set1/n2-calculator](set1/n2-calculator) |
| 1 | N3 | File manager using the fs and path modules | [set1/n3-file-manager](set1/n3-file-manager) |
| 2 | N4 | Basic HTTP server with home, about, contact, and 404 pages | [set2/n4-server](set2/n4-server) |
| 2 | N5 | REST-style books API with GET, POST, PUT, and DELETE | [set2/n5-api](set2/n5-api) |
| 2 | N6 | The N5 API extended with logger and JSON middleware | [set2/n6-middleware](set2/n6-middleware) |

## How to run

### N1

    cd set1/n1-setup
    npm install
    npm start

### N2

    cd set1/n2-calculator
    node index.js add 12 8
    node index.js subtract 12 8
    node index.js multiply 12 8
    node index.js divide 12 8
    node index.js average 10 20 30
    node index.js divide 5 0
    node index.js power 2 3

### N3

    cd set1/n3-file-manager
    node index.js create notes.txt "Remember to drink water"
    node index.js create todo.txt "Finish ELEC 3 activity in set 1"
    node index.js create ideas.txt "Make automated system for jjjk"
    node index.js read notes.txt
    node index.js update notes.txt "Remember to drink water 8 glasses of water every day!"
    node index.js read notes.txt
    node index.js create temp.txt "temp file will be deleted"
    node index.js list
    node index.js delete temp.txt
    node index.js list
    node index.js read nofile.txt
    node index.js delete nofile.txt
    node index.js create notes.txt "again"

### N4 (open http://localhost:8000)

    node set2/n4-server/server.js

### N5 (open http://localhost:3000/api/books)

    node set2/n5-api/server.js

### N6 (open http://localhost:3000/api/books)

    node set2/n6-middleware/server.js

N5 and N6 both use port 3000, so run only one of them at a time.

## Screenshots

### N1
![N1 npm start](set1/n1-setup/screenshots/Screenshot_n1.png)

### N2
![N2 operations](set1/n2-calculator/screenshots/Screenshot_n2.png)

### N3
![N3 list](set1/n3-file-manager/screenshots/Screenshot_n3.png)

### N4
![N4 pages](set2/n4-server/screenshots/Screenshot_n4.png)

### N5
![N5 books API](set2/n5-api/screenshots/Screenshot_n5.png)

### N6
![N6 all books](set2/n6-middleware/screenshots/Screenshot_n6_all_books.png)
![N6 show book 1](set2/n6-middleware/screenshots/Screenshot_n6_show_book_1.png)
![N6 add book](set2/n6-middleware/screenshots/Screenshot_n6_add_book.png)
![N6 update book 1](set2/n6-middleware/screenshots/Screenshot_n6_update_book_1.png)
![N6 delete book 2](set2/n6-middleware/screenshots/Screenshot_n6_delete_book_2.png)
![N6 logger output](set2/n6-middleware/screenshots/Screenshot_n6_logger.png)