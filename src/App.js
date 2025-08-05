import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Newpage from './pages/Newpage';
import Messagedpage from './pages/Messagedpage';
import { UserProvider } from './contexts/usercontexts';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/new" element={<Login />} />
          <Route path="/messages" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/new/page" element={<Newpage />} />
          <Route path="/messages/page" element={<Messagedpage />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
