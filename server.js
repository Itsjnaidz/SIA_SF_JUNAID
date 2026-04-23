const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

app.get('/', (req, res) => {
    res.send("<h1>Welcome to the MLBB Hero Database</h1><p>The Land of Dawn is live! Visit <a href='/heroes'>/heroes</a> to see the roster.</p>");
});

// Updated Dataset: MLBB Heroes & Items
let heroes = [
    { id: 1, name: "Gusion", role: "Assassin", difficulty: 9, item: "Holy Crystal", specialty: "Burst" },
    { id: 2, name: "Tigreal", role: "Tank", difficulty: 4, item: "Antique Cuirass", specialty: "Crowd Control" },
    { id: 3, name: "Layla", role: "Marksman", difficulty: 2, item: "Haas's Claws", specialty: "Reap" },
    { id: 4, name: "Nana", role: "Mage", difficulty: 3, item: "Necklace of Durance", specialty: "Poke" },
    { id: 5, name: "Chou", role: "Fighter", difficulty: 8, item: "Blade of Despair", specialty: "Control/Chase" },
    { id: 6, name: "Fanny", role: "Assassin", difficulty: 10, item: "Bloodlust Axe", specialty: "Chase" },
    { id: 7, name: "Estes", role: "Support", difficulty: 3, item: "Flask of the Oasis", specialty: "Guard/Heal" },
    { id: 8, name: "Gusion", role: "Assassin", difficulty: 9, item: "Genius Wand", specialty: "Magic Damage" },
    { id: 9, name: "Granger", role: "Marksman", difficulty: 5, item: "Hunter Strike", specialty: "Burst" },
    { id: 10, name: "Lancelot", role: "Assassin", difficulty: 8, item: "Endless Battle", specialty: "Charge" }
];

// --- 10 UPDATED ENDPOINTS ---

app.get('/heroes', (req, res) => res.json(heroes));

app.get('/heroes/:id', (req, res) => {
    const hero = heroes.find(h => h.id === parseInt(req.params.id));
    if (!hero) return res.status(404).json({ message: "Hero not found" });
    res.json(hero);
});

app.get('/heroes/role/:role', (req, res) => {
    const filtered = heroes.filter(h => h.role.toLowerCase() === req.params.role.toLowerCase());
    res.json(filtered);
});

app.get('/hardest-heroes', (req, res) => {
    const top = [...heroes].sort((a, b) => b.difficulty - a.difficulty).slice(0, 3);
    res.json(top);
});

app.get('/search', (req, res) => {
    const name = req.query.name || "";
    const results = heroes.filter(h => h.name.toLowerCase().includes(name.toLowerCase()));
    res.json(results);
});

app.get('/random-hero', (req, res) => {
    const randomIdx = Math.floor(Math.random() * heroes.length);
    res.json(heroes[randomIdx]);
});

app.get('/stats', (req, res) => {
    res.json({ 
        totalHeroes: heroes.length, 
        roles: [...new Set(heroes.map(h => h.role))] 
    });
});

app.post('/heroes', (req, res) => {
    const newHero = { id: heroes.length + 1, ...req.body };
    heroes.push(newHero);
    res.status(201).json(newHero);
});

app.put('/heroes/:id', (req, res) => {
    const index = heroes.findIndex(h => h.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "Hero not found" });
    heroes[index] = { ...heroes[index], ...req.body };
    res.json(heroes[index]);
});

app.delete('/heroes/:id', (req, res) => {
    heroes = heroes.filter(h => h.id !== parseInt(req.params.id));
    res.json({ message: "Hero banished from the Land of Dawn" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MLBB Server running on port ${PORT}`));