async function getNode(id: string) {
  const res = await fetch(`http://localhost:3001/nodes/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export default async function NodePage({ params }: { params: { id: string } }) {
  const node = await getNode(params.id);
  if (!node) return <div className="p-8">Node not found</div>;

  return (
    <main className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-2">{node.title}</h1>
      <div className="text-sm text-gray-500 mb-4">
        {node.type} · {node.status}
      </div>
      <p className="text-gray-700 whitespace-pre-wrap">{node.content}</p>
    </main>
  );
}
