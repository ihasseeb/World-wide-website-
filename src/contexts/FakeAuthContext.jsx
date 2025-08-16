import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "login":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "logout":
      return { ...state, user: null, isAuthenticated: false };
    default:
      throw new Error("Unknown action");
  }
}

const FAKE_USER = {
  name: "HaseeB",
  email: "ihaseeb0085@gmail.com",
  password: "Khan0085#",
  avatar:
    "https://scontent.fpew3-1.fna.fbcdn.net/v/t39.30808-6/480528046_1622544848648537_345410184693153878_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=hfvXFRWkmacQ7kNvwFoz8bW&_nc_oc=Adnz9DZ5VWV4H7lFT9mDhMCaMGfWUg7Z1xBLf_agRp2dJu6WLoKNDOD5Ti2m9bRF1xY&_nc_zt=23&_nc_ht=scontent.fpew3-1.fna&_nc_gid=TN-Ms1PfzbU0EHx-rJZABQ&oh=00_AfUnPFuvw_QNMIGZMfGqMXaV3ySe3Djqgy8ZOCxubg3ZvQ&oe=689C112E",
};

function AuthProvider({ children }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    reducer,
    initialState
  );

  function login(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password)
      dispatch({ type: "login", payload: FAKE_USER });
  }

  function logout() {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("AuthContext was used outside AuthProvider");
  return context;
}

export { AuthProvider, useAuth };
