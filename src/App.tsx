import './App.css'
import { useProductTree } from './store/useProductTree.ts'
import Node from './components/Node.tsx'
import { useState } from 'react'

function App() {
    const tree = useProductTree((s) => s.tree)

    const [viewType, setViewType] = useState<'products' | 'json'>('products')

    return (
        <div style={{ padding: '20px' }}>
            <h1>Gestionnaire de Produits</h1>

            <div>
                <button onClick={() => setViewType('products')}>
                    Vue Produits
                </button>
                <button onClick={() => setViewType('json')}>Vue JSON</button>
            </div>

            {viewType === 'products' ? (
                <table className="product-tree-table">
                    <thead>
                        <tr>
                            <th>Nom du produit</th>
                            <th>Quantité</th>
                            <th>Prix HT</th>
                            <th>Total</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <Node node={tree} />
                    </tbody>
                </table>
            ) : (
                <pre
                    style={{
                        backgroundColor: 'rgba(0,0,0,.5)',
                        color: 'white',
                    }}
                >
                    {JSON.stringify(tree, null, 2)}
                </pre>
            )}
        </div>
    )
}

export default App
