
// import './App.css'
// import RegistrationForm from './components/RegistrationForm'
// //import ControlledForm from './components/ControlledForm'
// //import UncontrolledForm from './components/UncontrolledForm'

// function App() {


//   return (
//     <>
//       {/* <ControlledForm/> */}
//       {/* <UncontrolledForm/> */}
//       <RegistrationForm/>
//     </>
//   )
// }

// export default App
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NewRegistration from './components/NewRegistration';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<NewRegistration />} />
        <Route path="/register" element={<NewRegistration />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;