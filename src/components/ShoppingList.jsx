import { useState, useMemo } from 'react';
import { useMealPlan } from '../context/MealPlanContext';

// Mock Ingredient Database with Zones
const INGREDIENT_DB = {
    'Oatmeal with Berries': [
        { name: 'Oats', zone: 'Grains' },
        { name: 'Mixed Berries', zone: 'Produce' },
        { name: 'Almond Milk', zone: 'Dairy/Alternatives' }
    ],
    'Scrambled Eggs & Toast': [
        { name: 'Eggs', zone: 'Dairy/Alternatives' },
        { name: 'Whole Wheat Bread', zone: 'Bakery' },
        { name: 'Butter', zone: 'Dairy/Alternatives' }
    ],
    'Greek Yogurt Parfait': [
        { name: 'Greek Yogurt', zone: 'Dairy/Alternatives' },
        { name: 'Granola', zone: 'Grains' },
        { name: 'Honey', zone: 'Pantry' }
    ],
    'Grilled Chicken Salad': [
        { name: 'Chicken Breast', zone: 'Meat' },
        { name: 'Mixed Greens', zone: 'Produce' },
        { name: 'Cherry Tomatoes', zone: 'Produce' },
        { name: 'Vinaigrette', zone: 'Pantry' }
    ],
    'Quinoa Buddha Bowl': [
        { name: 'Quinoa', zone: 'Grains' },
        { name: 'Chickpeas', zone: 'Canned Goods' },
        { name: 'Sweet Potato', zone: 'Produce' },
        { name: 'Tahini', zone: 'Pantry' }
    ],
    'Turkey Wrap': [
        { name: 'Turkey Slices', zone: 'Deli' },
        { name: 'Tortilla Wrap', zone: 'Bakery' },
        { name: 'Lettuce', zone: 'Produce' },
        { name: 'Cheese', zone: 'Dairy/Alternatives' }
    ],
    'Salmon with Asparagus': [
        { name: 'Salmon Fillet', zone: 'Seafood' },
        { name: 'Asparagus', zone: 'Produce' },
        { name: 'Lemon', zone: 'Produce' }
    ],
    'Beef Stir Fry': [
        { name: 'Beef Strips', zone: 'Meat' },
        { name: 'Broccoli', zone: 'Produce' },
        { name: 'Soy Sauce', zone: 'Pantry' },
        { name: 'Rice', zone: 'Grains' }
    ],
    'Lentil Curry': [
        { name: 'Lentils', zone: 'Canned Goods' },
        { name: 'Coconut Milk', zone: 'Canned Goods' },
        { name: 'Curry Paste', zone: 'Pantry' },
        { name: 'Spinach', zone: 'Produce' }
    ],
    'Apple & Almonds': [
        { name: 'Apple', zone: 'Produce' },
        { name: 'Almonds', zone: 'Snacks' }
    ],
    'Protein Shake': [
        { name: 'Protein Powder', zone: 'Supplements' },
        { name: 'Almond Milk', zone: 'Dairy/Alternatives' }
    ]
};

export default function ShoppingList({ onClose }) {
    const { currentPlan } = useMealPlan();
    const [activeTab, setActiveTab] = useState('shopping'); // 'shopping' or 'pantry'
    const [checkedItems, setCheckedItems] = useState({});

    // Pantry State
    const [pantryItems, setPantryItems] = useState([
        { id: 1, name: 'Olive Oil', expiry: '2024-12-01' },
        { id: 2, name: 'Protein Powder', expiry: '2025-01-15' },
        { id: 3, name: 'Greek Yogurt', expiry: '2023-11-25' } // Expiring soon example
    ]);
    const [newItem, setNewItem] = useState('');

    const shoppingList = useMemo(() => {
        if (!currentPlan) return {};

        const list = {};
        currentPlan.forEach(day => {
            Object.values(day.meals).forEach(meal => {
                const ingredients = INGREDIENT_DB[meal.name] || [];
                ingredients.forEach(ing => {
                    if (!list[ing.zone]) list[ing.zone] = new Set();
                    list[ing.zone].add(ing.name);
                });
            });
        });

        // Convert Sets to Arrays
        const sortedList = {};
        Object.keys(list).sort().forEach(zone => {
            sortedList[zone] = Array.from(list[zone]).sort();
        });

        return sortedList;
    }, [currentPlan]);

    const toggleItem = (item) => {
        setCheckedItems(prev => ({
            ...prev,
            [item]: !prev[item]
        }));
    };

    const addPantryItem = (e) => {
        e.preventDefault();
        if (!newItem) return;
        const today = new Date();
        const nextWeek = new Date(today.setDate(today.getDate() + 7)).toISOString().split('T')[0];
        setPantryItems([...pantryItems, { id: Date.now(), name: newItem, expiry: nextWeek }]);
        setNewItem('');
    };

    const getExpiryStatus = (dateStr) => {
        const today = new Date();
        const expiry = new Date(dateStr);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return { label: 'Expired', color: 'var(--color-text-danger)' };
        if (diffDays <= 3) return { label: 'Expiring Soon', color: 'orange' };
        return { label: 'Good', color: 'var(--color-text-success)' };
    };

    return (
        <div className="shopping-list" style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: '400px',
            backgroundColor: 'var(--color-bg-secondary)',
            boxShadow: '-5px 0 20px rgba(0,0,0,0.5)',
            padding: 'var(--spacing-lg)',
            overflowY: 'auto',
            zIndex: 1000,
            borderLeft: '1px solid var(--color-bg-card)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
                <h2>My Kitchen</h2>
                <button onClick={onClose} className="btn" style={{ padding: 'var(--spacing-xs) var(--spacing-sm)' }}>✕</button>
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)', borderBottom: '1px solid var(--color-bg-card)' }}>
                <button
                    onClick={() => setActiveTab('shopping')}
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: 'var(--spacing-sm)',
                        color: activeTab === 'shopping' ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
                        borderBottom: activeTab === 'shopping' ? '2px solid var(--color-accent-primary)' : 'none',
                        fontWeight: 'bold'
                    }}
                >
                    Shopping List
                </button>
                <button
                    onClick={() => setActiveTab('pantry')}
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: 'var(--spacing-sm)',
                        color: activeTab === 'pantry' ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
                        borderBottom: activeTab === 'pantry' ? '2px solid var(--color-accent-primary)' : 'none',
                        fontWeight: 'bold'
                    }}
                >
                    Pantry & Expiry
                </button>
            </div>

            {activeTab === 'shopping' ? (
                <>
                    {Object.entries(shoppingList).map(([zone, items]) => (
                        <div key={zone} style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <h3 style={{
                                color: 'var(--color-text-accent)',
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginBottom: 'var(--spacing-sm)',
                                borderBottom: '1px solid rgba(255,255,255,0.1)',
                                paddingBottom: 'var(--spacing-xs)'
                            }}>
                                {zone}
                            </h3>
                            <ul style={{ listStyle: 'none' }}>
                                {items.map(item => (
                                    <li key={item} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        marginBottom: 'var(--spacing-xs)',
                                        opacity: checkedItems[item] ? 0.5 : 1,
                                        textDecoration: checkedItems[item] ? 'line-through' : 'none',
                                        cursor: 'pointer'
                                    }} onClick={() => toggleItem(item)}>
                                        <div style={{
                                            width: '16px',
                                            height: '16px',
                                            borderRadius: '4px',
                                            border: '2px solid var(--color-text-secondary)',
                                            marginRight: 'var(--spacing-sm)',
                                            backgroundColor: checkedItems[item] ? 'var(--color-text-secondary)' : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {checkedItems[item] && <span style={{ fontSize: '10px', color: 'var(--color-bg-primary)' }}>✓</span>}
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div style={{ marginTop: 'var(--spacing-xl)', paddingTop: 'var(--spacing-lg)', borderTop: '1px solid var(--color-bg-card)' }}>
                        <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => alert('Synced to Shopping App (Mock)')}>
                            Sync to Shopping App 📱
                        </button>
                    </div>
                </>
            ) : (
                <div className="pantry-view">
                    <form onSubmit={addPantryItem} style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
                        <input
                            type="text"
                            value={newItem}
                            onChange={e => setNewItem(e.target.value)}
                            placeholder="Add item..."
                            style={{
                                flex: 1,
                                padding: 'var(--spacing-sm)',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--color-bg-card)',
                                backgroundColor: 'var(--color-bg-primary)',
                                color: 'var(--color-text-primary)'
                            }}
                        />
                        <button type="submit" className="btn btn-primary">+</button>
                    </form>

                    <ul style={{ listStyle: 'none' }}>
                        {pantryItems.map(item => {
                            const status = getExpiryStatus(item.expiry);
                            return (
                                <li key={item.id} style={{
                                    backgroundColor: 'var(--color-bg-primary)',
                                    padding: 'var(--spacing-sm)',
                                    borderRadius: 'var(--radius-sm)',
                                    marginBottom: 'var(--spacing-sm)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <span>{item.name}</span>
                                    <span style={{ fontSize: '0.8rem', color: status.color, fontWeight: 'bold' }}>
                                        {status.label} ({item.expiry})
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
}
