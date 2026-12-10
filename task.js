class Book {
  constructor(title, author, year, genre) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.genre = genre;
  }
}

const library = new Map([
  ['1001', new Book('Harry Potter and the Goblet of Fire', 'J. K. Rowling', 2000, 'Fantasy')],
  ['1002', new Book('The Road', 'Cormac McCarthy', 2006, 'Post-apocalyptic fiction')],
  ['1003', new Book('Sapiens', 'Yuval Noah Harari', 2014, 'Nonfiction')],
]);

const booksToSave = [...library].filter(([, book]) => book.year > 2000);
const json = JSON.stringify(booksToSave, null, 2);

const loadedBooks = JSON.parse(json);
const restoredLibrary = new Map(
  loadedBooks.map(([isbn, book]) => [
    isbn,
    new Book(book.title, book.author, book.year, book.genre),
  ]),
);

const isbnToFind = '1002';
const foundBook = restoredLibrary.get(isbnToFind);

console.log('JSON:', json);
console.log('Restored books:', restoredLibrary.size);
console.log(`Book with ISBN ${isbnToFind}:`, foundBook ?? 'not found');
