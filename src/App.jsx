import { useState } from 'react'
import { ProfileProvider, useProfile } from './context/ProfileContext'
import { MealPlanProvider, useMealPlan } from './context/MealPlanContext'
import ProfilePage from './pages/ProfilePage'
import WeeklyGrid from './components/WeeklyGrid'
import ShoppingList from './components/ShoppingList'

function Dashboard() {
  const { profile } = useProfile();
  const { currentPlan, generatePlan } = useMealPlan();
  const [showShoppingList, setShowShoppingList] = useState(false);

  if (!currentPlan) {
    return (
      <div className="dashboard">
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Welcome Back, {profile.name}!</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
            Your <strong>{profile.goal.replace('_', ' ')}</strong> plan is ready to be generated.
          </p>
          <button onClick={generatePlan} className="btn btn-primary">Generate This Week's Plan</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <WeeklyGrid onOpenShoppingList={() => setShowShoppingList(true)} />
      {showShoppingList && <ShoppingList onClose={() => setShowShoppingList(false)} />}
    </>
  );
}

function AppContent() {
  const { profile } = useProfile();

  return (
    <div className="app-shell">
      <header className="app-header" style={{
        padding: 'var(--spacing-md)',
        borderBottom: '1px solid var(--color-bg-card)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-text-accent)' }}>
          FitnessAgent
        </h1>
        <nav>
          {profile && (
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                Hi, {profile.name}
              </span>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--color-accent-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold'
              }}>
                {profile.name[0].toUpperCase()}
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="container" style={{ marginTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-xl)' }}>
        {!profile ? (
          <ProfilePage />
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  )
}

function App() {
  return (
    <ProfileProvider>
      <MealPlanProvider>
        <AppContent />
      </MealPlanProvider>
    </ProfileProvider>
  )
}

export default App
