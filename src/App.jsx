import React from 'react'
import { useState, useEffect, useRef, createContext } from 'react'
import './App.css'
import Nav from './Components/Nav'
import Home from './Components/Home'
import About from './Components/About'
import Contacts from './Components/Contacts'
import {
  // createContext,
  RouterContextProvider,
  RouterProvider,
} from "react-router";
import { createBrowserRouter } from 'react-router';

const router = createBrowserRouter(
  [
    {
      path : "/",
      element : 
      <div>
        <Nav/>
        <Home/>
      </div>

    },
    {
      path : "/about",
      element : 
      <div>
        <Nav/>
        <About/>
      </div>

    },
    {
      path : "/contacts",
      element : 
      <div>
        <Nav/>
        <Contacts/>
      </div>

    },
  ]
)

const App = () => {
  return (
    <div>
      <RouterProvider router = {router}/>
    </div>
  )
}

export default App
