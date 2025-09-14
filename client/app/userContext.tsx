import { useContext, createContext, useState, ReactNode } from "react";
import { createClient } from "@/api/client";
import type { User } from "@/api/client";

type Profile = {
  id: string;
  username: string;
  role: string | null; // for now
  biography: string;
  is_public: boolean;
  badge_notifications: boolean;
  community_updates: boolean;
  profile_picture_url: string | null;
};

const supabase = createClient();

const UserContext = createContext<{
  user: User | null;
  profile: Profile | null;
} | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  return (
    <UserContext.Provider value={{ user, profile }}>
      {children}
    </UserContext.Provider>
  );
}


export const useUser = () => {
  return useContext(UserContext);
};