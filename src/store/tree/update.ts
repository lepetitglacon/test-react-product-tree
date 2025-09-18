import type { ProductNode } from '../useProductTree.ts'

export function updateRecursive(
    node: ProductNode,
    id: string,
    updater: (node: ProductNode) => ProductNode
): ProductNode {
    if (node.id === id) return updater(node)
    return {
        ...node,
        children: node.children.map((c) => updateRecursive(c, id, updater)),
    }
}
