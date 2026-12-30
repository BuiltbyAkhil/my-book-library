const API = '/api/books';
const list = document.querySelector('#books');
const message = document.querySelector('#message');
const form = document.querySelector('#book-form');
const preview = document.querySelector('#preview');
const fileInput = form.elements.coverImage;

form.elements.publishedYear.max = new Date().getFullYear();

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

// Live image preview and file check
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  preview.hidden = true;
  if (!file) return;

  if (!/\.(jpe?g|png|webp)$/i.test(file.name) || file.size > 2 * 1024 * 1024) {
    fileInput.value = '';
    return showMessage('Choose a jpg, jpeg, png or webp image up to 2 MB', true);
  }
  preview.src = URL.createObjectURL(file);
  preview.width = 140;
  preview.hidden = false;
  showMessage('');
});

// Add a book
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const result = await request(API, { method: 'POST', body: new FormData(form) });
    form.reset();
    preview.hidden = true;
    showMessage(result.message);
    await loadBooks();
  } catch (error) {
    showMessage(error.message, true);
  }
});

loadBooks();