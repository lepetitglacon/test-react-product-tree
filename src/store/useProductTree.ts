import { create } from 'zustand/react'
import { createJSONStorage, persist } from 'zustand/middleware'
import { updateRecursive } from './tree/update.ts'
import { computeTree } from './tree/compute.ts'
import { v4 as uuid } from 'uuid'

type ProductTreeStore = {
    tree: ProductNode
    add: (parentId: string, child: ProductNode) => void
    addProduct: (
        parentId: string,
        product?: Partial<ProductNode>
    ) => ProductNode
    addSection: (parentId: string) => ProductNode
    update: (id: string, updateData: Partial<ProductNode>) => void
    applyDiscount: (id: string, discount: number) => void
    generateTestData: (count: number) => void
    reset: () => void
}

const initialTree: ProductNode = {
    id: 'root',
    type: 'section',
    name: 'Root',
    children: [],
    appliedRules: [],
    ttc: 0,
    vat: 0,
    ht: 0,
    quantity: 1,
    discount: 0,
    isDirty: false,
}

export const useProductTree = create<ProductTreeStore>()(
    persist(
        (set, get) => ({
            tree: initialTree,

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
            addProduct: (parentId, productDto?: Partial<ProductNode>) => {
                const product = {
                    id: uuid(),
                    type: 'product',
                    name: 'Nouveau produit',
                    children: [],
                    ttc: 0,
                    ht: 0,
                    vat: 0,
                    quantity: 1,
                    discount: 0,
                    appliedRules: {},
                    ...productDto,
                } as ProductNode
                get().add(parentId, product)
                return product
            },
            addSection: (parentId) => {
                const section = {
                    id: uuid(),
                    type: 'section',
                    name: 'Section',
                    children: [],
                    ttc: 0,
                    ht: 0,
                    quantity: 1,
                    discount: 0,
                    vat: 0,
                    appliedRules: {},
                    isDirty: true,
                } as ProductNode
                get().add(parentId, section)
                return section
            },
            update: (id, updateData) =>
                set((state) => {
                    const updated = updateRecursive(state.tree, id, (node) => ({
                        ...node,
                        ...updateData,
                        isDirty: true,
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
            generateTestData: (count) => {
                const sections: string[] = []
                for (let i = 0; i < count; i++) {
                    if (Math.random() > 0.8) {
                        sections.push(get().addSection('root').id)
                    }
                    get().addProduct(sections[i % sections.length], {
                        name: `Produit ${i + 1}`,
                        ht: Math.round(Math.random() * 1000) / 100,
                        quantity: Math.floor(Math.random() * 10) + 1,
                    })
                }
            },
            reset: () =>
                set((state) => {
                    state.tree = initialTree
                    return { tree: state.tree }
                }),
        }),
        {
            name: 'product-tree-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ tree: state.tree }),
            onRehydrateStorage: () => (state, error) => {
                if (error) {
                    console.log(
                        'Erreur lors de la restauration des données:',
                        error
                    )
                    // Retourne l'état par défaut en cas d'erreur
                    return {
                        tree: {
                            id: 'root',
                            type: 'section',
                            name: 'Root',
                            children: [],
                            appliedRules: [],
                            total: 0,
                            price: 0,
                            quantity: 1,
                            discount: 0,
                            vat: 0,
                        },
                    }
                }
            },
            skipHydration: false,
        }
    )
)

export type ProductNode = {
    id: string
    type: 'product' | 'section'
    name: string
    ht: number
    quantity: number
    discount: number
    children: ProductNode[]
    appliedRules: Record<string, number>
    ttc: number
    isDirty: boolean
    vat: number
}
