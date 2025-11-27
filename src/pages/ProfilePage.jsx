import ProfileForm from '../components/ProfileForm';
import { useProfile } from '../context/ProfileContext';

export default function ProfilePage() {
    const { profile } = useProfile();

    const handleComplete = () => {
        // In a real app, this might redirect to the dashboard
        console.log("Profile setup complete!");
        window.location.reload(); // Simple reload to refresh state in App (MVP)
    };

    return (
        <div className="profile-page">
            <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
                <h1 style={{ fontSize: '2.5rem', background: 'linear-gradient(to right, var(--color-text-accent), var(--color-accent-hover))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Customize Your Plan
                </h1>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '500px', margin: 'var(--spacing-md) auto' }}>
                    Tell us about your goals and preferences so we can build the perfect meal plan for you.
                </p>
            </div>
            <ProfileForm onComplete={handleComplete} />
        </div>
    );
}
