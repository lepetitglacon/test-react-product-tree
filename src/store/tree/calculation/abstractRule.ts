import type { ProductNode } from '../../useProductTree.ts'

export default abstract class AbstractRule {
    abstract applies(node: ProductNode): boolean

    abstract apply(node: ProductNode): ProductNode

    mark(node: ProductNode, result: any) {
        node.appliedRules[this.constructor.name] = result
    }
}
