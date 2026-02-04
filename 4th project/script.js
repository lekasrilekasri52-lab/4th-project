const booksDiv = document.getElementById("books");
const searchInput = document.getElementById("search");
const topGenreDiv = document.getElementById("topGenre");

let allBooks = [];

async function loadBooks(){
  const res = await fetch("main.json");
  const data = await res.json();

  // available books only
  allBooks = data.filter(book => book.available);

  localStorage.setItem("books", JSON.stringify(allBooks));

  showTopGenre(allBooks);
  displayBooks(allBooks);
}

function displayBooks(books){
  booksDiv.innerHTML = books.map((book,index)=>`
    <div class="card">
      <img src="${book.img}">
      <div class="info">
        <b>${book.title}</b><br>
        Genre: ${book.genre}<br>
        Rating: ${"★".repeat(book.rating)}${"☆".repeat(5-book.rating)}
      </div>
      <div class="actions">
        <button onclick="readBook('${book.title}')">Read</button>
        <button onclick="addBook(${index})">Add</button>
        <button onclick="buyBook('${book.title}')">Buy</button>
      </div>
    </div>
  `).join("");
}

searchInput.addEventListener("input", e=>{
  const val = e.target.value.toLowerCase();
  const filtered = allBooks.filter(b =>
    b.title.toLowerCase().includes(val)
  );
  displayBooks(filtered);
});

function showTopGenre(books){
  const result = books.reduce((acc,b)=>{
    acc[b.genre] = (acc[b.genre]||0) + b.rating;
    return acc;
  },{});

  const top = Object.keys(result)
    .reduce((a,b)=>result[a]>result[b]?a:b);

  topGenreDiv.textContent = "⭐ Top Rated Genre: " + top;
}

function readBook(title){
  alert("📖 Reading: " + title);
}

function buyBook(title){
  alert("🛒 Buying: " + title);
}

function addBook(index){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(allBooks[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("✅ Book added to cart");
}

loadBooks();
