import React from 'react'
import HomePage from './pages/Home/HomePage'
import LoginPage from './pages/Login/LoginPage'
import ProfilePage from './pages/Profile/ProfilePage'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/profile' element={<ProfilePage />} />

      </Routes>
    </div>
  )
}

export default App




// import axios from "axios";
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/users")
//       .then(res => setUsers(res.data));
//   }, []);

//   const addUser = async () => {
//     await axios.post("http://localhost:5000/api/users", {
//       name: "Alice",
//       email: "alice@test.com"
//     });

//     const res = await axios.get("http://localhost:5000/api/users");
//     setUsers(res.data);
//   };

//   return (
//     <div>
//       <h1>MERN Connection</h1>
//       <button onClick={addUser}>Add User</button>

//       {users.map(user => (
//         <p key={user._id}>
//           {user.name} - {user.email}
//         </p>
//       ))}
//     </div>
//   );
// }

// export default App;
