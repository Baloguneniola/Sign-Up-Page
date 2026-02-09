import React, { useState, useEffect } from 'react';
import SignInForm from './sign-in';
import LogIn from './login';
import Home from './home';
import './App.css';

function App() {
  const [login, setlogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const change = () => {
    setlogin(!login);
  }

  if (isLoggedIn) {
    return <Home />;
  }

  return (
    <div className="App">
      {login ? <LogIn toggleForm={change} onLoginSuccess={handleLoginSuccess} /> : <SignInForm toggleForm={change} />}
    </div>
  );
}

export default App;