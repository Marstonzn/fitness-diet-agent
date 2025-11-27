import { useState } from 'react';
import { useProfile } from '../context/ProfileContext';

const GOALS = [
    { id: 'weight_loss', label: 'Weight Loss', icon: '🏃‍♂️', desc: 'Burn fat & get lean' },
    { id: 'muscle_gain', label: 'Muscle Gain', icon: '💪', desc: 'Build strength & mass' },
    { id: 'maintenance', label: 'Maintenance', icon: '🧘', desc: 'Stay healthy & fit' }
];

const DIETS = [
    { id: 'none', label: 'No Restrictions' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'keto', label: 'Keto' },
    { id: 'paleo', label: 'Paleo' }
];

export default function ProfileForm({ onComplete }) {
    const { updateProfile } = useProfile();
    const [formData, setFormData] = useState({
        name: '',
        goal: '',
        diet: 'none',
        allergies: '',
        calories: 2000
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(formData);
        if (onComplete) onComplete();
    };

    return (
        <div className="profile-form-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center' }}>Setup Your Profile</h2>

            <form onSubmit={handleSubmit} className="card">
                {/* Name Input */}
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-secondary)' }}>
                        What should we call you?
                    </label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-bg-card)',
                            backgroundColor: 'var(--color-bg-primary)',
                            color: 'var(--color-text-primary)',
                            fontSize: '1rem'
                        }}
                        placeholder="Enter your name"
                    />
                </div>

                {/* Goal Selection */}
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-secondary)' }}>
                        What is your primary goal?
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
                        {GOALS.map(goal => (
                            <div
                                key={goal.id}
                                onClick={() => setFormData({ ...formData, goal: goal.id })}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    border: `2px solid ${formData.goal === goal.id ? 'var(--color-accent-primary)' : 'transparent'}`,
                                    backgroundColor: formData.goal === goal.id ? 'rgba(14, 165, 233, 0.1)' : 'var(--color-bg-primary)',
                                    cursor: 'pointer',
                                    textAlign: 'center',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-xs)' }}>{goal.icon}</div>
                                <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{goal.label}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{goal.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Diet Type */}
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-secondary)' }}>
                        Dietary Preference
                    </label>
                    <select
                        value={formData.diet}
                        onChange={e => setFormData({ ...formData, diet: e.target.value })}
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-bg-card)',
                            backgroundColor: 'var(--color-bg-primary)',
                            color: 'var(--color-text-primary)',
                            fontSize: '1rem'
                        }}
                    >
                        {DIETS.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
                    </select>
                </div>

                {/* Allergies / Taboos */}
                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-secondary)' }}>
                        Allergies or Dislikes (comma separated)
                    </label>
                    <textarea
                        value={formData.allergies}
                        onChange={e => setFormData({ ...formData, allergies: e.target.value })}
                        placeholder="e.g. Peanuts, Cilantro, Shellfish"
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-bg-card)',
                            backgroundColor: 'var(--color-bg-primary)',
                            color: 'var(--color-text-primary)',
                            fontSize: '1rem',
                            minHeight: '100px'
                        }}
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Save Profile & Continue
                </button>
            </form>
        </div>
    );
}
