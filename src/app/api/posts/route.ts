let posts = [
  { id: 1, title: "First Post", body: "Hello world" },
  { id: 2, title: "Second Post", body: "Next.js CRUD" },
];

// READ
export async function GET() {
  return Response.json(posts);
}

// CREATE
export async function POST(req: Request) {
  const data = await req.json();

  const newPost = {
    id: Date.now(),
    title: data.title,
    body: data.body,
  };

  posts.push(newPost);

  return Response.json(newPost);
}

// UPDATE
export async function PUT(req: Request) {
  const data = await req.json();

  posts = posts.map((post) =>
    post.id === data.id ? { ...post, ...data } : post
  );

  return Response.json({ success: true });
}

// DELETE
export async function DELETE(req: Request) {
  const { id } = await req.json();
  posts = posts.filter((post) => post.id !== id);

  return Response.json({ success: true });
}
