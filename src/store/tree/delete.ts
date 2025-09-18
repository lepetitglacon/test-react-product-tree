import type {ProductNode} from "../useProductTree.ts";

export function deleteRecursive(node: ProductNode, id: string): ProductNode | null {
    if (node.id === id) return null;
    return { ...node, children: node.children.map((c) => deleteRecursive(c, id)).filter(Boolean) as ProductNode[] };
}