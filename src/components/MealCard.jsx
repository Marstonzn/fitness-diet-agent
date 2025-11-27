export default function MealCard({ type, meal }) {
    if (!meal) return null;

    return (
        <div className="meal-card" style={{
            backgroundColor: 'var(--color-bg-card)',
            padding: 'var(--spacing-sm)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: 'var(--spacing-sm)',
            borderLeft: '3px solid var(--color-accent-primary)'
        }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {type}
            </div>
            <div style={{ fontWeight: '600', margin: 'var(--spacing-xs) 0' }}>
                {meal.name}
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                <span>🔥 {meal.calories} kcal</span>
                <span>💪 {meal.protein}g</span>
            </div>
        </div>
    );
}
