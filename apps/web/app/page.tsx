import { api } from '@/lib/api';
import { Node } from '@/types';

export default async function Home() {
  const res = await api.nodes.list();
  const nodes: Node[] = res.data;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Loreforge Nodes</h1>
      <ul className="space-y-2">
        {nodes.map((node) => (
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
