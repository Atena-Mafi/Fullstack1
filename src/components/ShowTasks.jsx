 import{ Button,Card, Modal } from 'react-bootstrap';

import  data from '../sample-data.json'

import { useState } from 'react';
import '../style/ShowTasks.css';

import { ModalDeleteTask } from './ModalDeleteTask';

 export function ShowTasks(){

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const handleCloseDeleteModal= () => setShowDeleteModal(false);
  const handleOpenDeleteModal = () =>setShowDeleteModal(true);





const[tasks,setTasks]=useState(data.tasks);

const toggleCompleted=(taskId)=>{

const updatedTask=tasks.map(task=>

taskId === task._id ? {...task,  completed:!task.completed} : task
)
setTasks(updatedTask)
}


const toggleStar=(taskId)=>{


const updated=tasks.map(task=>

taskId===task._id ? {...task , important : !task.important} : task
)

setTasks(updated);
 }


    return(

    <div className="showTasks container-fluid">
    {tasks.map(task=>(

  <Card key={task._id}  className='card' >
        <div className='t-part'><p>Main</p></div>
      <Card.Body className='card-body'>
        <div className='main-part'>
        <div>
        <p className='title-part'>{task.title}</p>
        <p className='description'>{task.description}</p>
        </div>

        <div className='date-part'>
          <i class="bi bi-calendar4-range"></i>
         <p>{new Date(task.deadline).toLocaleDateString()}</p>
         </div>

         </div>
         <div  className='bottom-part'> 

         <Button className= {task.completed? "completed d-md-inline" : "complete-btn d-md-inline" }   variant="primary" onClick={()=>toggleCompleted(task._id)} 
          >{task.completed ? "completed" :"uncompleted"} </Button>
         
         <i className= {task.completed? "bi bi-check d-md-none " : "bi bi-x d-md-none" }   ></i>
                  
           <div className='right-part'>
            <i className={task.important?"bi bi-star-fill" :"bi bi-star"} onClick={()=>toggleStar(task._id)}
             style={{color: task.important ? " #FF515F" : undefined}}></i>

            <i className="bi bi-trash3-fill"  onClick={handleOpenDeleteModal}></i>

            <i className="bi bi-three-dots-vertical"></i>
         </div>
          </div>
        
      </Card.Body>
    </Card>

    )
  )}
  < ModalDeleteTask   show={showDeleteModal} handleClose={handleCloseDeleteModal} />
    </div>
    )
}