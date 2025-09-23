import type { ProductNode } from '../useProductTree.ts'
import QuantityRule from './calculation/rules/QuantityRule.ts'
import ChildrenRule from './calculation/rules/ChildrenRule.ts'
import DiscountRule from './calculation/rules/DiscountRule.ts'
import VatRule from './calculation/rules/VatRule.ts'

const rules = [
    new QuantityRule(),
    new DiscountRule(),
    new VatRule(),
    new ChildrenRule(),
]

export function computeTree(node: ProductNode): ProductNode {
    const withChildren = {
        ...node,
        children: node.children.map((childNode) => computeTree(childNode)),
    }

    let resultNode = { ...withChildren }
    for (const rule of rules) {
        if (rule.applies(node)) {
            console.log(rule.constructor.name, 'applies to', node.id)
            resultNode = rule.apply(node)
        }
    }
    return { ...resultNode }
}
