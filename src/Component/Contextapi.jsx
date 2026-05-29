import { createContext, useContext } from "react";

const UserContext = createContext();

export function useUser() {
  return useContext(UserContext);
}

export function UserProvider({ children }) {
  const userData = {
    name: "Guest User",
    email: "guest@finantrack.com",
    photoURL:
      "https://tse4.mm.bing.net/th/id/OIP.ggBRADGHUw55UEqLPwkl-gHaHa?pid=Api&P=0&h=180",
  };

  return (
    <UserContext.Provider value={{ userData }}>
      {children}
    </UserContext.Provider>
  );
}