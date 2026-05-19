import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Skills from './pages/Skills.jsx'
import Projects from './pages/Projects.jsx'
import Experience from './pages/Experience.jsx'
import Contact from './pages/Contact.jsx'

function Main() {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <App
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
        />
      ),
      children: [
        { path: '/', element: <Home setSelectedIndex={setSelectedIndex} /> },
        { path: 'Home', element: <Home setSelectedIndex={setSelectedIndex} /> },
        { path: 'Skills', element: <Skills setSelectedIndex={setSelectedIndex} /> },
        { path: 'Projects', element: <Projects setSelectedIndex={setSelectedIndex} /> },
        { path: 'Experience', element: <Experience setSelectedIndex={setSelectedIndex} /> },
        { path: 'Contact', element: <Contact setSelectedIndex={setSelectedIndex} /> },
      ],
    },
  ])

  return <RouterProvider router={router} />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Main />
  </StrictMode>
)