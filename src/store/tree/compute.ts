import type { ProductNode } from '../useProductTree.ts'

export function computeTree(node: ProductNode): ProductNode {
    node.total = node.price * node.quantity * (1 - node.discount / 100)

    if (node.children.length > 0) {
        node.total += node.children.reduce(
            (sum, child) => sum + computeTree(child).total,
            0
        )
    }

    const withChildren = {
        ...node,
        children: node.children.map((childNode) => computeTree(childNode)),
    }
    return { ...withChildren }
}
