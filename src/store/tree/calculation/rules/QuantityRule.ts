import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class QuantityRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.type === 'product' && node.price > 0 && node.quantity > 0
    }

    apply(node: ProductNode) {
        node.total = node.price * node.quantity
        this.mark(node, node.total)
        return node
    }
}
