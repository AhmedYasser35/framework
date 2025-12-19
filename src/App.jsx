import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter , Router, RouterProvider} from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Portfolio from './components/Portfolio/Portfolio'
import Contact from './components/Contact/Contact'
import MainPage from './components/mainPage/MainPage'
import About from './components/About/About'
let route = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index:true , element:<MainPage/>},
      { path: "About", element: <About /> },
      { path: "Portfolio", element: <Portfolio /> },
      { path: "Contact", element: <Contact /> },
    ],
  },
]);
function App() {
  
  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
