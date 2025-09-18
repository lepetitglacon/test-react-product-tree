import { create } from 'zustand/react'
import { updateRecursive } from './tree/update.ts'
import { computeTree } from './tree/compute.ts'

type ProductTreeStore = {
    tree: ProductNode
    add: (parentId: string, child: ProductNode) => void
    update: (id: string, updateData: Partial<ProductNode>) => void
    applyDiscount: (id: string, discount: number) => void
}

export const useProductTree = create<ProductTreeStore>((set) => ({
    tree: {
        id: 'root',
        name: 'Root',
        children: [],
        total: 0,
        price: 0,
        quantity: 1,
        discount: 0,
    },

    add: (parentId, child) =>
        set((state) => {
            const updated = updateRecursive(
                state.tree,
                parentId,
                (parentNode) => ({
                    ...parentNode,
                    children: [...parentNode.children, child],
                })
            )
            return { tree: computeTree(updated) }
        }),
    update: (id, updateData) =>
        set((state) => {
            const updated = updateRecursive(state.tree, id, (node) => ({
                ...node,
                ...updateData,
            }))
            return { tree: computeTree(updated) }
        }),
    applyDiscount: (id, discount) =>
        set((state) => {
            const updated = updateRecursive(state.tree, id, (n) => ({
                ...n,
                discount,
            }))
            return { tree: computeTree(updated) }
        }),
}))

export type ProductNode = {
    id: string
    name: string
    price: number
    quantity: number
    discount: number
    children: ProductNode[]
    total: number
}
