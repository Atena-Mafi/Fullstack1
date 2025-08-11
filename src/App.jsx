import { useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { AllTasks } from './pages/AlltasksPage'
import { ImportantTasks } from './pages/ImportantTasksPage'
import { MainTasks } from './pages/MainPage'
import { CompletedTasks } from './pages/CompletedTasksPage'
import { UncompletedTasks } from './pages/UncopletedTasksPage'
import { SecondaryTasks } from './pages/SecondaryPage'
import { Header } from './components/Header'
import { TaskTitle } from './components/TaskTitle'
import { TaskControlers } from './components/TaskControlers'
import './style/App.css'

import { ShowTasks } from './components/ShowTasks'

function App() {
  const [count, setCount] = useState(0)

  

  return (
       <div className='container-one'>
      
   <BrowserRouter> 

    <Sidebar/>

    <div className='container container-two'>
        <Header/>
        <TaskTitle/>
        <TaskControlers/>
        <ShowTasks/>
   <Routes>

      <Route path='/' element={<AllTasks/>}  />
       
      <Route path='/important' element={<ImportantTasks/>}  />
      
      <Route path='/completed' element={<CompletedTasks/>}  />
      
      <Route path='/uncompleted' element={<UncompletedTasks/>}  />

        <Route path='/secondary' element={<SecondaryTasks/>}  />
      
      <Route path='/main' element={<MainTasks/>}  />
      
      </Routes>
      </div>
  
   </BrowserRouter> 
      </div>
  )

}

export default App
