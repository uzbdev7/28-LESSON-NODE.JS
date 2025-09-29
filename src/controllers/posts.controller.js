import { readDB, writeDB } from "../helpers/db.js";

const POSTS_FILE = "./src/db/posts.json";

export async function getAllPosts(req, res) {
    const posts = await readDB(POSTS_FILE);
    res.json(posts);
}

export async function getPostById(req, res) {
    const posts = await readDB(POSTS_FILE);
    const post = posts.find(p => p.id === Number(req.params.id));
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
}

export async function createPost(req, res) {
    const posts = await readDB(POSTS_FILE);
    const newPost = req.body;

    newPost.id = Date.now();
    newPost.slug = newPost.title.toLowerCase().replace(/\s+/g, "-");

    if (posts.find(p => p.slug === newPost.slug)) {
        return res.status(400).json({ error: "Slug already exists" });
    }

    posts.push(newPost);
    await writeDB(POSTS_FILE, posts);
    res.status(201).json(newPost);
}

export async function updatePost(req, res) {
    const posts = await readDB(POSTS_FILE);
    const idx = posts.findIndex(p => p.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: "Post not found" });

    posts[idx] = { ...posts[idx], ...req.body };
    await writeDB(POSTS_FILE, posts);
    res.json(posts[idx]);
}

export async function deletePost(req, res) {
    let posts = await readDB(POSTS_FILE);
    const idx = posts.findIndex(p => p.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: "Post not found" });

    posts.splice(idx, 1);
    await writeDB(POSTS_FILE, posts);
    res.status(204).send();
}
