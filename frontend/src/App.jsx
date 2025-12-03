import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Verify from './pages/Verify.jsx'
import Verifyemail from './pages/VerifyEmail.jsx'
import { UserProvider } from './context/userContext.jsx'
import { Toaster } from './components/ui/sonner.jsx'
import Navbar from './components/Navbar.jsx'                   
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Forgotpassword from './pages/Forgotpassword.jsx'
import VerifyOTP from './pages/VerifyOTP.jsx'
import ChangePassword from './pages/ChangePassword.jsx'

const router = createBrowserRouter([
  
  {
    path: '/',
    element: <ProtectedRoute><Navbar /><Home /></ProtectedRoute>
  },
  {
    path: '/signup',
    element: <Signup />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/verifyemail',
    element: <Verifyemail />
  },
  {
    path: '/verify/:token',
    element: <Verify />
  },
  {
    path: '/verify',
    element: <Verifyemail />
  }
  ,
  {
    path: '/forgotpassword',
    element: <Forgotpassword />
  },{
    path:'/verifyotp/:email',
    element:<VerifyOTP />
  },
  {
    path:'/changepassword/:email',
    element:<ChangePassword />
  }
]);

const App = () => {
  return (
    <UserProvider>
      <div>
        <Toaster />
        <RouterProvider router={router} />
      </div>
    </UserProvider>
  )
}

export default App
