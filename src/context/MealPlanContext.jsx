import { createContext, useContext, useState } from 'react';
import { useProfile } from './ProfileContext';

const MealPlanContext = createContext();

export const useMealPlan = () => {
    const context = useContext(MealPlanContext);
    if (!context) {
        throw new Error('useMealPlan must be used within a MealPlanProvider');
    }
    return context;
};

// Mock Data
const MEAL_TEMPLATES = {
    breakfast: [
        { name: 'Oatmeal with Berries', calories: 350, protein: 12, tags: ['vegetarian'] },
        { name: 'Scrambled Eggs & Toast', calories: 400, protein: 20, tags: ['vegetarian', 'keto'] },
        { name: 'Greek Yogurt Parfait', calories: 300, protein: 15, tags: ['vegetarian'] }
    ],
    lunch: [
        { name: 'Grilled Chicken Salad', calories: 450, protein: 40, tags: ['keto', 'paleo'] },
        { name: 'Quinoa Buddha Bowl', calories: 500, protein: 18, tags: ['vegetarian', 'vegan'] },
        { name: 'Turkey Wrap', calories: 480, protein: 30, tags: [] }
    ],
    dinner: [
        { name: 'Salmon with Asparagus', calories: 550, protein: 45, tags: ['keto', 'paleo'] },
        { name: 'Beef Stir Fry', calories: 600, protein: 35, tags: ['paleo'] },
        { name: 'Lentil Curry', calories: 450, protein: 22, tags: ['vegetarian', 'vegan'] }
    ],
    snack: [
        { name: 'Apple & Almonds', calories: 200, protein: 6, tags: ['vegetarian', 'vegan', 'paleo'] },
        { name: 'Protein Shake', calories: 150, protein: 25, tags: ['vegetarian', 'keto'] }
    ]
};

export const MealPlanProvider = ({ children }) => {
    const { profile } = useProfile();
    const [currentPlan, setCurrentPlan] = useState(null);

    const generatePlan = () => {
        if (!profile) return;

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const newPlan = days.map(day => ({
            day,
            meals: {
                breakfast: getRandomMeal('breakfast'),
                lunch: getRandomMeal('lunch'),
                dinner: getRandomMeal('dinner'),
                snack: getRandomMeal('snack')
            }
        }));

        setCurrentPlan(newPlan);
    };

    const getRandomMeal = (type) => {
        const options = MEAL_TEMPLATES[type];
        // In a real app, filter by profile.diet and profile.allergies here
        return options[Math.floor(Math.random() * options.length)];
    };

    return (
        <MealPlanContext.Provider value={{ currentPlan, generatePlan }}>
            {children}
        </MealPlanContext.Provider>
    );
};
