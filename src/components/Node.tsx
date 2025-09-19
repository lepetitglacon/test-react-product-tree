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
            <tr className="node-row">
                <td style={indentStyle} className="node-name">
                    {node.name || 'Unnamed'}
                </td>
                <td className="node-price">
                    {node.type === 'product' ? (
                        <input
                            type="number"
                            step="0.01"
                            value={localNode.price}
                            onChange={(e) => {
                                setLocalNode({
                                    ...localNode,
                                    price: Number(e.target.value),
                                })
                            }}
                            onBlur={(e) => {
                                update(node.id, {
                                    price: Number(e.target.value),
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
                <td className="node-total">{node.total.toFixed(2)}€</td>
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
                <td className="node-total">{node.total.toFixed(2)}€</td>
                <td className="node-actions"></td>
            </tr>

            <tr>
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
            </tr>
            {node.children.map((childNode) => (
                <Node node={childNode} key={childNode.id} depth={depth + 1} />
            ))}
        </>
    )
}

export default Node
