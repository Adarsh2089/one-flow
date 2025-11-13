import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase.config';

const AuthContext = createContext(null);

const avatarFor = (name, email) => {
  const seed = name || email || 'User';
  return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundType=gradientLinear&fontFamily=Helvetica`;
};

const prettyRole = (r) => ({ manager:'Manager', team_member:'Team Member', finance:'Finance', admin:'Admin' }[r] || r || 'User');

const augmentUser = (firebaseUser, firestoreData) => {
  if (!firebaseUser) return null;
  const nameCandidate = firestoreData?.name || firebaseUser.displayName || firebaseUser.email || 'User';
  const emailCandidate = firebaseUser.email || '';
  const avatarCandidate = firestoreData?.avatar || firebaseUser.photoURL || avatarFor(nameCandidate, emailCandidate);
  
  return {
    id: firebaseUser.uid,
    name: nameCandidate,
    email: emailCandidate,
    role: prettyRole(firestoreData?.role),
    roleRaw: firestoreData?.role || 'user',
    hourly_rate: firestoreData?.hourly_rate ?? 0,
    avatar: avatarCandidate,
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch user data from Firestore
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          const firestoreData = userDoc.exists() ? userDoc.data() : {};
          
          setUser(augmentUser(firebaseUser, firestoreData));
        } catch (e) {
          console.error('Error fetching user data:', e);
          setUser(augmentUser(firebaseUser, {}));
        }
      } else {
        setUser(null);
      }
      setLoading(false);
      setInitialized(true);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // User state will be updated by onAuthStateChanged
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name, email, password, role = 'user') => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;
      
      // Create user document in Firestore
      await setDoc(doc(db, 'users', userId), {
        name,
        email,
        role,
        hourly_rate: 0,
        createdAt: new Date().toISOString()
      });
      
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const updateAvatar = async (url) => {
    if (!user) return;
    try {
      const userDocRef = doc(db, 'users', user.id);
      await setDoc(userDocRef, { avatar: url }, { merge: true });
      setUser(prev => prev ? { ...prev, avatar: url } : prev);
    } catch (e) {
      console.error('Error updating avatar:', e);
    }
  };

  const value = { 
    user, 
    token: null, // No JWT token with Firebase 
    loading, 
    error, 
    initialized, 
    login, 
    signup, 
    logout, 
    updateAvatar 
  };
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

