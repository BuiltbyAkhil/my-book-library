const API = '/api/books';
const list = document.querySelector('#books');
const message = document.querySelector('#message');
const form = document.querySelector('#book-form');
const formTitle = document.querySelector('#form-title');
const preview = document.querySelector('#preview');
const saveButton = document.querySelector('#save');
const cancelButton = document.querySelector('#cancel');
const fileInput = form.elements.coverImage;
let editingId = null; // null means we are adding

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

function showPreview(src) {
  preview.hidden = !src;
  preview.width = 140;
  if (src) preview.src = src;
}

function bookCard(book) {
  const card = element('article');
  const image = element('img');
  image.src = `/uploads/${book.coverImage}`;
  image.alt = `Cover of ${book.title}`;
  image.width = 160;

  const editButton = element('button', 'Edit', 'secondary');
  editButton.addEventListener('click', () => startEdit(book));
  const deleteButton = element('button', 'Delete', 'danger');
  deleteButton.addEventListener('click', () => deleteBook(book));
  const actions = element('div', '', 'actions');
  actions.append(editButton, deleteButton);

  card.append(
    image,
    element('h3', book.title),
    element('p', `by ${book.author}`),
    element('p', `${book.genre}, ${book.publishedYear}`),
    element('p', `Price: ₹${book.price.toFixed(2)}`),
    actions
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

function resetForm() {
  editingId = null;
  form.reset();
  showPreview('');
  fileInput.required = true;
  cancelButton.hidden = true;
  formTitle.textContent = 'Add a book';
  saveButton.textContent = 'Add book';
}

function startEdit(book) {
  resetForm();
  editingId = book._id;
  for (const field of ['title', 'author', 'genre', 'price', 'publishedYear']) {
    form.elements[field].value = book[field];
  }
  showPreview(`/uploads/${book.coverImage}`);
  fileInput.required = false; // a new cover is optional
  cancelButton.hidden = false;
  formTitle.textContent = 'Edit book';
  saveButton.textContent = 'Save changes';
  form.scrollIntoView();
}

async function deleteBook(book) {
  if (!confirm(`Delete "${book.title}"?`)) return;
  try {
    const result = await request(`${API}/${book._id}`, { method: 'DELETE' });
    if (editingId === book._id) resetForm();
    showMessage(result.message);
    await loadBooks();
  } catch (error) {
    showMessage(error.message, true);
  }
}

// Live image preview and file check
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  if (!/\.(jpe?g|png|webp)$/i.test(file.name) || file.size > 2 * 1024 * 1024) {
    fileInput.value = '';
    return showMessage('Choose a jpg, jpeg, png or webp image up to 2 MB', true);
  }
  showPreview(URL.createObjectURL(file));
  showMessage('');
});

// Add or update a book
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const url = editingId ? `${API}/${editingId}` : API;
  const method = editingId ? 'PUT' : 'POST';
  try {
    const result = await request(url, { method, body: new FormData(form) });
    resetForm();
    showMessage(result.message);
    await loadBooks();
  } catch (error) {
        showMessage(error.message, true);
  }
});

cancelButton.addEventListener('click', resetForm);
loadBooks();