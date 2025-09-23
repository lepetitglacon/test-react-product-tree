import { type ProductNode, useProductTree } from '../store/useProductTree.ts'
import { useState } from 'react'

function Node({ node, depth = 0 }: { node: ProductNode; depth?: number }) {
    const addSection = useProductTree((state) => state.addSection)
    const addProduct = useProductTree((state) => state.addProduct)
    const update = useProductTree((state) => state.update)

    const indentStyle = {
        paddingLeft: `${depth * 20}px`,
    }

    const [localNode, setLocalNode] = useState<ProductNode>(node)

    return (
        <>
            {node.type === 'section' && (
                <tr className="section-separator">
                    <td></td>
                </tr>
            )}
            <tr
                className="node-row"
                style={{
                    marginTop: node.type === 'section' ? '80px' : 0,
                    borderSpacing: node.type === 'section' ? '80px' : 0,
                    borderTop: node.type === 'section' ? '80px' : 0,
                }}
            >
                <td
                    style={{
                        ...indentStyle,
                        marginTop: node.type === 'section' ? '80px' : 0,
                    }}
                    className="node-name"
                >
                    {node.name || 'Unnamed'}

                    {node.type === 'section' && (
                        <>
                            <button onClick={() => addProduct(node.id)}>
                                Produit
                            </button>
                            <button onClick={() => addSection(node.id)}>
                                Section
                            </button>
                        </>
                    )}
                </td>
                <td className="node-price">
                    {node.type === 'product' ? (
                        <input
                            type="number"
                            step="0.01"
                            value={localNode.ht}
                            onChange={(e) => {
                                setLocalNode({
                                    ...localNode,
                                    ht: Number(e.target.value),
                                })
                            }}
                            onBlur={(e) => {
                                update(node.id, {
                                    ht: Number(e.target.value),
                                })
                            }}
                            className="price-input"
                        />
                    ) : (
                        <span>-</span>
                    )}
                </td>

                <td className="node-quantity">
                    <input
                        type="number"
                        step="0.01"
                        value={node.quantity}
                        onChange={(e) => {
                            update(node.id, {
                                quantity: Number(e.target.value),
                            })
                        }}
                        className="quantity-input"
                    />
                </td>
                <td className="node-total">
                    {node.appliedRules?.['QuantityRule'] ??
                        node.appliedRules?.['ChildrenRule']}
                </td>
                <td className="node-quantity">
                    <input
                        type="number"
                        step="0.01"
                        value={node.discount}
                        onChange={(e) => {
                            update(node.id, {
                                discount: Number(e.target.value),
                            })
                        }}
                        className="quantity-input"
                    />
                </td>
                <td className="node-total">{node.ttc.toFixed(2)}€</td>
                <td className="node-total">
                    {node.type === 'product' && (
                        <input
                            type="number"
                            step="0.01"
                            value={node.vat}
                            onChange={(e) => {
                                update(node.id, {
                                    vat: Number(e.target.value),
                                })
                            }}
                            className="quantity-input"
                        />
                    )}
                </td>
                <td className="node-total">{node.ttc.toFixed(2)}€</td>
                <td className="node-actions"></td>
            </tr>

            {node.children.map((childNode) => (
                <Node node={childNode} key={childNode.id} depth={depth + 1} />
            ))}
        </>
    )
}

export default Node
