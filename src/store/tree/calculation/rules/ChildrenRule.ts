import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class ChildrenRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.type === 'section' && node.children.length > 0
    }

    apply(node: ProductNode) {
        node.total = node.children.reduce((sum, child) => sum + child.total, 0)
        this.mark(node, node.total)
        return node
    }
}
