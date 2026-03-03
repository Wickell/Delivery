import { AuthContext } from "@/providers/Auth.Provider";
import { useContext } from "react";

export const useAuth = () => useContext(AuthContext)