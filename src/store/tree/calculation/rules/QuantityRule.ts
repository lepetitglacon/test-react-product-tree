import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class QuantityRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.type === 'product' && node.ht > 0 && node.quantity > 0
    }

    apply(node: ProductNode) {
        node.ttc = node.ht * node.quantity
        this.mark(node, node.ttc)
        return node
    }
}
