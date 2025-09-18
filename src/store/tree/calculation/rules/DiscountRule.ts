import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class DiscountRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.total > 0 && node.discount > 0
    }

    apply(node: ProductNode) {
        const reduction = (node.total * node.discount) / 100
        node.total -= reduction
        this.mark(node, reduction)
        return node
    }
}
