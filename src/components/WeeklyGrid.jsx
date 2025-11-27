import MealCard from './MealCard';
import { useMealPlan } from '../context/MealPlanContext';

export default function WeeklyGrid({ onOpenShoppingList }) {
    const { currentPlan, generatePlan } = useMealPlan();

    if (!currentPlan) {
        return (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
                    No plan generated yet.
                </p>
                <button onClick={generatePlan} className="btn btn-primary">
                    Generate Plan
                </button>
            </div>
        );
    }

    return (
        <div className="weekly-grid">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
                <h2>Your Weekly Plan</h2>
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                    <button onClick={onOpenShoppingList} className="btn btn-primary">
                        🛒 Shop Ingredients
                    </button>
                    <button onClick={generatePlan} className="btn" style={{ backgroundColor: 'var(--color-bg-card)', color: 'var(--color-text-secondary)' }}>
                        Regenerate
                    </button>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--spacing-lg)'
            }}>
                {currentPlan.map((dayPlan) => (
                    <div key={dayPlan.day} className="card">
                        <h3 style={{
                            borderBottom: '1px solid rgba(255,255,255,0.1)',
                            paddingBottom: 'var(--spacing-sm)',
                            marginBottom: 'var(--spacing-md)',
                            color: 'var(--color-text-accent)'
                        }}>
                            {dayPlan.day}
                        </h3>
                        <MealCard type="Breakfast" meal={dayPlan.meals.breakfast} />
                        <MealCard type="Lunch" meal={dayPlan.meals.lunch} />
                        <MealCard type="Dinner" meal={dayPlan.meals.dinner} />
                        <MealCard type="Snack" meal={dayPlan.meals.snack} />
                    </div>
                ))}
            </div>
        </div>
    );
}
