import React, { useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthProvider = ({ children }) => {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log(currentUser);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  // const authInfo = {

  // }
  return <AuthContext>{children}</AuthContext>;
};

export default AuthProvider;
