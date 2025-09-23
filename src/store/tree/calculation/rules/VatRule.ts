import type { ProductNode } from '../../../useProductTree.ts'
import AbstractRule from '../abstractRule.ts'

export default class VatRule extends AbstractRule {
    applies(node: ProductNode) {
        return node.ttc > 0 && node.vat > 0
    }

    apply(node: ProductNode) {
        const vatAmount = (node.ttc * node.vat) / 100
        node.ttc += node.ttc * (node.vat / 100)
        this.mark(node, vatAmount)
        return node
    }
}
