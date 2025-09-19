import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class VatRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.total > 0 && node.vat > 0
    }

    apply(node: ProductNode) {
        node.total += node.total * (node.vat / 100)
        this.mark(node, node.total)
        return node
    }
}
