"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type Role = "farmer" | "processor" | "retailer" | "consumer" | "regulator" | null;

export interface UserProfile {
    role: Role;
    name: string;
    walletAddress?: string;
    location?: string;
}

interface RoleContextType {
    user: UserProfile | null;
    setUser: (user: UserProfile | null) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const RoleContext = createContext<RoleContextType>({
    user: null,
    setUser: () => { },
    logout: () => { },
    isAuthenticated: false,
});

export function RoleProvider({ children }: { children: React.ReactNode }) {
    const [user, setUserState] = useState<UserProfile | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem("agri-user");
        if (stored) {
            try {
                setUserState(JSON.parse(stored));
            } catch {
                localStorage.removeItem("agri-user");
            }
        }
    }, []);

    const setUser = (u: UserProfile | null) => {
        setUserState(u);
        if (u) {
            localStorage.setItem("agri-user", JSON.stringify(u));
        } else {
            localStorage.removeItem("agri-user");
        }
    };

    const logout = () => setUser(null);

    return (
        <RoleContext.Provider value={{ user, setUser, logout, isAuthenticated: !!user }}>
            {children}
        </RoleContext.Provider>
    );
}

export const useRole = () => useContext(RoleContext);
