const API = '/api/books';
const list = document.querySelector('#books');
const message = document.querySelector('#message');

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? 'error' : '';
}

async function request(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!result.success) throw new Error(result.message);
  return result;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function bookCard(book) {
  const card = element('article');
  const image = element('img');
  image.src = `/uploads/${book.coverImage}`;
  image.alt = `Cover of ${book.title}`;
  image.width = 160;

  card.append(
    image,
    element('h3', book.title),
    element('p', `by ${book.author}`),
    element('p', `${book.genre}, ${book.publishedYear}`),
    element('p', `Price: ₹${book.price.toFixed(2)}`)
  );
  return card;
}

async function loadBooks() {
  try {
    const { data } = await request(API);
    list.replaceChildren(...data.map(bookCard));
    if (!data.length) list.append(element('p', 'No books yet.'));
  } catch (error) {
    showMessage(error.message, true);
  }
}

loadBooks();