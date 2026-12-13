const posts = await Bun.file("POSTS.json").json().catch(() => []);
console.log(`Boost X posts: ${Array.isArray(posts) ? posts.length : 0}`);
