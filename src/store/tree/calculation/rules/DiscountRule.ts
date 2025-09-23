import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class DiscountRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.ttc > 0 && node.discount > 0
    }

    apply(node: ProductNode) {
        const reduction = (node.ttc * node.discount) / 100
        node.ttc -= reduction
        this.mark(node, reduction)
        return node
    }
}
