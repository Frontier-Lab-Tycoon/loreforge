async function getNodes() {
  const res = await fetch('http://localhost:3001/nodes', { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  const nodes = await getNodes();
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Loreforge Nodes</h1>
      <ul className="space-y-2">
        {nodes.map((node: any) => (
          <li key={node.id} className="border p-3 rounded">
            <a href={`/nodes/${node.id}`} className="text-blue-600 hover:underline">
              {node.title}
            </a>
            <span className="ml-2 text-sm text-gray-500">({node.type})</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
