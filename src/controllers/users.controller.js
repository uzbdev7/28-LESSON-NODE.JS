import { readDB, writeDB } from "../helpers/db.js";

const USERS_FILE = "./src/db/users.json";

export async function getAllUsers(req, res) {
    const users = await readDB(USERS_FILE);
    res.json(users);
}

export async function getUserById(req, res) {
    const users = await readDB(USERS_FILE);
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
}

export async function createUser(req, res) {
    const users = await readDB(USERS_FILE);
    const newUser = req.body;

    if (users.find(u => u.email === newUser.email)) {
        return res.status(400).json({ error: "Email already exists" });
    }

    newUser.id = Date.now();
    users.push(newUser);
    await writeDB(USERS_FILE, users);
    res.status(201).json(newUser);
}

export async function updateUser(req, res) {
    const users = await readDB(USERS_FILE);
    const idx = users.findIndex(u => u.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: "User not found" });

    users[idx] = { ...users[idx], ...req.body };
    await writeDB(USERS_FILE, users);
    res.json(users[idx]);
}

export async function deleteUser(req, res) {
    let users = await readDB(USERS_FILE);
    const idx = users.findIndex(u => u.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: "User not found" });

    users.splice(idx, 1);
    await writeDB(USERS_FILE, users);
    res.status(204).send();
}
