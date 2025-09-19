import './App.css'
import { useProductTree } from './store/useProductTree.ts'
import Node from './components/Node.tsx'
import { useState } from 'react'
import { stringify } from 'zipson/lib'

function App() {
    const tree = useProductTree((s) => s.tree)
    const generateTestData = useProductTree((s) => s.generateTestData)
    const reset = useProductTree((s) => s.reset)

    const [viewType, setViewType] = useState<'products' | 'json' | 'zipson'>(
        'products'
    )

    // Compter le nombre total de nœuds
    const countNodes = (node: any): number => {
        return (
            1 +
            (node.children?.reduce(
                (sum: number, child: any) => sum + countNodes(child),
                0
            ) || 0)
        )
    }
    const totalNodes = countNodes(tree) - 1 // -1 pour exclure le root

    return (
        <div style={{ padding: '20px' }}>
            <h1>Gestionnaire de Produits</h1>

            <div
                style={{
                    marginBottom: '10px',
                    fontSize: '14px',
                    color: '#666',
                }}
            >
                Total d'éléments dans l'arbre : <strong>{totalNodes}</strong>
            </div>

            <div
                style={{
                    marginBottom: '20px',
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                }}
            >
                <button onClick={() => setViewType('products')}>
                    Vue Produits
                </button>
                <button onClick={() => setViewType('json')}>Vue JSON</button>
                <button onClick={() => setViewType('zipson')}>
                    Vue Zipson
                </button>

                <div
                    style={{ marginLeft: '20px', display: 'flex', gap: '10px' }}
                >
                    <button
                        onClick={() => generateTestData(100)}
                        style={{
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '4px',
                        }}
                    >
                        Générer 100 items
                    </button>
                    <button
                        onClick={() => generateTestData(1000)}
                        style={{
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '4px',
                        }}
                    >
                        Générer 1 000 items
                    </button>
                    <button
                        onClick={() => generateTestData(10000)}
                        style={{
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '4px',
                        }}
                    >
                        Générer 10 000 items ⚠️
                    </button>
                </div>
                <button onClick={reset}>Reset</button>
            </div>

            {viewType === 'products' && (
                <table className="product-tree-table">
                    <thead>
                        <tr>
                            <th>Nom du produit</th>
                            <th>Prix HT</th>
                            <th>Quantité</th>
                            <th>Total</th>
                            <th>Discount</th>
                            <th>Total HT</th>
                            <th>TVA</th>
                            <th>Total TTC</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <Node node={tree} />
                    </tbody>
                </table>
            )}

            {viewType === 'json' && (
                <pre
                    style={{
                        backgroundColor: 'rgba(0,0,0,.5)',
                        color: 'white',
                    }}
                >
                    {JSON.stringify(tree, null, 2)}
                </pre>
            )}

            {viewType === 'zipson' && (
                <pre
                    style={{
                        backgroundColor: 'rgba(0,0,0,.5)',
                        color: 'white',
                        wordWrap: 'break-word',
                    }}
                >
                    {stringify(tree)}
                </pre>
            )}
        </div>
    )
}

export default App
