import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Root from './routes/Root.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './assets/Components/Home/Home.jsx'
import ViewDetails from './assets/Components/ViewDetails/ViewDetails.jsx'
import Aplieadjobs from './assets/Components/AplieadJobs/Aplieadjobs.jsx'
import { Features } from 'tailwindcss'
import ErrorPage from './assets/Components/ErrorPage/ErrorPage.jsx'

const route=createBrowserRouter([
  {

path:'/',
element: <Root></Root>,
errorElement: <ErrorPage></ErrorPage>,
children:[
  {
    path:'/',
    element : <Home></Home>,
    
  },
      {
        path:'/details/:id',
        loader:(()=> fetch('/Jobs.json')),
        element: <ViewDetails></ViewDetails>
      }
    ,

    {

path: '/Applied',
 loader:(()=> fetch('/Jobs.json')),
element: <Aplieadjobs></Aplieadjobs>

    }

    ,

    {
path:'/Feature',
 loader:(()=> fetch('/Jobs.json')),
element:<Aplieadjobs></Aplieadjobs>

    }
  
]
},


])

createRoot(document.getElementById('root')).render(
  <StrictMode>
  
    <RouterProvider router={route} />
  
  </StrictMode>,
)
