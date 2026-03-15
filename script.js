const myLibrary = [];

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  displayLibrary();
}

function displayLibrary() {
  const libraryDisplay = document.getElementById('libraryDisplay');
  libraryDisplay.innerHTML = '';
  myLibrary.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.setAttribute('data-id', book.id);
    card.innerHTML = `
      <strong>${book.title}</strong>
      <div>Author: ${book.author}</div>
      <div>Pages: ${book.pages}</div>
      <div>Read: ${book.read ? 'Yes' : 'No'}</div>
      <button class="toggleReadBtn">Toggle Read</button>
      <button class="removeBtn">Remove</button>
    `;
    libraryDisplay.appendChild(card);
  });
}

// Example books for testing
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 310, true);
addBookToLibrary('1984', 'George Orwell', 328, false);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, true);

displayLibrary();
// Show New Book form
document.getElementById('newBookBtn').addEventListener('click', () => {
  const formContainer = document.getElementById('bookFormContainer');
  formContainer.innerHTML = `
    <form id="bookForm">
      <label>Title: <input type="text" name="title" required></label><br>
      <label>Author: <input type="text" name="author" required></label><br>
      <label>Pages: <input type="number" name="pages" required></label><br>
      <label>Read: <input type="checkbox" name="read"></label><br>
      <button type="submit">Add Book</button>
      <button type="button" id="cancelFormBtn">Cancel</button>
    </form>
  `;
  formContainer.style.display = 'block';
  document.getElementById('cancelFormBtn').onclick = () => {
    formContainer.style.display = 'none';
    formContainer.innerHTML = '';
  };
  document.getElementById('bookForm').onsubmit = function(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const title = formData.get('title');
    const author = formData.get('author');
    const pages = parseInt(formData.get('pages'), 10);
    const read = formData.get('read') === 'on';
    addBookToLibrary(title, author, pages, read);
    formContainer.style.display = 'none';
    formContainer.innerHTML = '';
  };
});

// Remove and Toggle Read buttons
document.getElementById('libraryDisplay').addEventListener('click', function(e) {
  const card = e.target.closest('.book-card');
  if (!card) return;
  const bookId = card.getAttribute('data-id');
  if (e.target.classList.contains('removeBtn')) {
    const idx = myLibrary.findIndex(b => b.id === bookId);
    if (idx !== -1) {
      myLibrary.splice(idx, 1);
      displayLibrary();
    }
  } else if (e.target.classList.contains('toggleReadBtn')) {
    const book = myLibrary.find(b => b.id === bookId);
    if (book) {
      book.toggleRead();
      displayLibrary();
    }
  }
});
