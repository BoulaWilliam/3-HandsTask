import {  createHashRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Layout from './Components/Layout/Layout'
import Users  from './Pages/Users/Users';
import NotFound from './Pages/NotFound/NotFound';

function App() {

  const router  = createHashRouter([
    {path:'/',element:<Layout/>, children:[
      {index:true, element:<Home/>},
      {path:'users',element:<Users/>},
      {path:'*',element:<NotFound/>}

    ]}
  ])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
