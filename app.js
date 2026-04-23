const API_URL = "https://junaid-sia-lab2.onrender.com"; 

async function fetchHeroes() {
    const response = await fetch(`${API_URL}/heroes`);
    const data = await response.json();
    displayData(data);
}

async function searchHeroes() {
    const query = document.getElementById('searchInput').value;
    const response = await fetch(`${API_URL}/search?name=${query}`);
    const data = await response.json();
    displayData(data);
}

async function fetchHardest() {
    const response = await fetch(`${API_URL}/hardest-heroes`);
    const data = await response.json();
    displayData(data);
}

function displayData(heroes) {
    const container = document.getElementById('hero-list');
    container.innerHTML = heroes.map(h => `
        <div class="card">
            <h3>${h.name}</h3>
            <p><strong>Role:</strong> ${h.role}</p>
            <p><strong>Specialty:</strong> ${h.specialty}</p>
            <p><strong>Core Item:</strong> <span style="color: #f39c12;">${h.item}</span></p>
            <p><strong>Difficulty:</strong> ${h.difficulty}/10</p>
        </div>
    `).join('');
}

// Initial Load
fetchHeroes();