import { createContext, useContext, useState, useEffect } from 'react';

const ProfileContext = createContext();

export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
};

export const ProfileProvider = ({ children }) => {
    const [profile, setProfile] = useState(() => {
        const saved = localStorage.getItem('fitness_agent_profile');
        return saved ? JSON.parse(saved) : null;
    });

    const updateProfile = (newData) => {
        setProfile(prev => {
            const updated = { ...prev, ...newData };
            localStorage.setItem('fitness_agent_profile', JSON.stringify(updated));
            return updated;
        });
    };

    const clearProfile = () => {
        setProfile(null);
        localStorage.removeItem('fitness_agent_profile');
    };

    return (
        <ProfileContext.Provider value={{ profile, updateProfile, clearProfile }}>
            {children}
        </ProfileContext.Provider>
    );
};
