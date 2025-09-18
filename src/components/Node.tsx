import { type ProductNode, useProductTree } from '../store/useProductTree.ts'
import { v4 as uuid } from 'uuid'

function Node({ node, depth = 0 }: { node: ProductNode; depth?: number }) {
    const add = useProductTree((state) => state.add)
    const update = useProductTree((state) => state.update)

    const indentStyle = {
        paddingLeft: `${depth * 20}px`,
    }

    return (
        <>
            <tr className="node-row">
                <td style={indentStyle} className="node-name">
                    {node.name || 'Unnamed'}
                </td>
                <td className="node-quantity">
                    <input
                        type="number"
                        value={node.quantity}
                        onChange={(e) => {
                            update(node.id, { quantity: Number(e.target.value) })
                        }}
                        className="quantity-input"
                    />
                </td>
                <td className="node-price">
                    {node.children.length === 0 ? (
                        <input
                            type="number"
                            value={node.price}
                            onChange={(e) => {
                                update(node.id, { price: Number(e.target.value) })
                            }}
                            className="price-input"
                        />
                    ) : (
                        <span>-</span>
                    )}
                </td>
                <td className="node-total">
                    {node.total.toFixed(2)}€
                </td>
                <td className="node-actions">
                    <button
                        onClick={() =>
                            add(node.id, {
                                id: uuid(),
                                name: 'Nouveau produit',
                                children: [],
                                total: 0,
                                price: 0,
                                quantity: 1,
                                discount: 0,
                            })
                        }
                        className="add-button"
                    >
                        +
                    </button>
                </td>
            </tr>
            {node.children.map((childNode) => (
                <Node node={childNode} key={childNode.id} depth={depth + 1} />
            ))}
        </>
    )
}

export default Node
