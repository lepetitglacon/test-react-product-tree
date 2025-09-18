import type {ProductNode} from "../useProductTree.ts";

export function addRecursive(node: ProductNode, parentId: string, child: ProductNode): ProductNode {
    if (node.id === parentId) {
        return { ...node, children: [...node.children, child] };
    }
    return { ...node, children: node.children.map((c) => addRecursive(c, parentId, child)) };
}