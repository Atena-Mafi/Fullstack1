 
 import '../style/TaskControlers.css'
 import{DropdownButton,Dropdown} from 'react-bootstrap'
 
 export function TaskControlers(){

    return(

    <div className='task-controler   container-fluid'>
        <div className='icons-box'>
   <i className="bi bi-list-task"></i>
       <i className="bi bi-grid"></i>
        </div>
    <DropdownButton id="dropdown-basic-button"  title="Sort by ">
      <Dropdown.Item className='item'   href="#/action-1">Sort by</Dropdown.Item>
      <Dropdown.Item className='item'  href="#/action-2">Order added</Dropdown.Item>
      <Dropdown.Item className='item'  href="#/action-3">Earlier first</Dropdown.Item>
       <Dropdown.Item className='item'  href="#/action-4">Later first</Dropdown.Item>
        <Dropdown.Item className='item'  href="#/action-5">Completed first</Dropdown.Item>
         <Dropdown.Item className='item'  href="#/action-6">Uncompleted first</Dropdown.Item>
    </DropdownButton>
    </div>
    )
};