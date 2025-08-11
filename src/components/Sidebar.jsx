 import '../style/Sidebar.css'
import { useState } from 'react';
import { ModalEditTask } from './ModalEditTask';
import { ModalAddTask } from './ModalAddTask';
import { NavLink } from 'react-router-dom';
import {Offcanvas, Button,Nav,NavDropdown,Modal,}from 'react-bootstrap';


export function Sidebar() {
// Modal Edit
  const [showEditModal, setShowEditModal] = useState(false);
  const handleCloseModal = () => setShowEditModal(false);
  const handleOpenModal = () =>setShowEditModal(true);
   const handleSubmit=(value)=>{
    console.log(value);
    
   };
// Modal


// Modal ADD
  const [showAddModal, setShowAddModal] = useState(false);
  const handleCloseAddModal = () => setShowAddModal(false);
  const handleOpenAddModal = () =>setShowAddModal(true);

   const handleSubmitAddModal=(value)=>{
    console.log(value);
   };
// Modal Add



  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();

  };

//   Offcanvas
 const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
//   Offcanvas


  return (
    <div className='sidebar-wrapper'>
      <Button variant="light" className="d-lg-none" onClick={handleShow}>
        ☰
      </Button>

      <Offcanvas show={show} onHide={handleClose} responsive="lg" className="custom-offcanvas">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>TO-DO-LIST</Offcanvas.Title>
        </Offcanvas.Header>
       
        <Offcanvas.Body className="custom-offcanvas" >
            <div className='sidebar '>
                <div className='top-part'>
                 <h6 style={{fontWeight:"bold"}}>TO-DO-LIST</h6>
        <Button variant="primary" style={{backgroundColor:"#7E4AF1" ,width:"90%"}}>Add new task</Button>
           </div>
     <Nav defaultActiveKey="/" className="flex-column nav">
       <Nav.Link as={NavLink} to='/' className='nav-link'>All tasks</Nav.Link>
      <Nav.Link as={NavLink} to='/important' className='nav-link'>Important tasks </Nav.Link>
      <Nav.Link as={NavLink} to='/completed' className='nav-link'>Completed tasks</Nav.Link>
      <Nav.Link as={NavLink} to='/uncompleted' className='nav-link'>Uncompleted tasks</Nav.Link>

       <NavDropdown title="Directories" id="nav-dropdown"  autoClose={false}>
        <NavDropdown.Item as={NavLink} to='/secondary' className='nav-link d-flex justify-content-between align-items-center secondary'>
        <span>Secondary</span>
        <span className='icons'>
         <i className="bi bi-pencil-square"onClick={handleOpenModal}></i>
         <i className="bi bi-trash3-fill"  onClick={handleClick}></i>
        </span>
        </NavDropdown.Item>
       <NavDropdown.Item as={NavLink} to='/main' className='nav-link' >Main</NavDropdown.Item> 
        <Button className='add-btn' onClick={handleOpenAddModal}>+New</Button>
      </NavDropdown>
    </Nav>
            </div>
      
        </Offcanvas.Body>
      </Offcanvas>
       <ModalEditTask  show={showEditModal} handleClose={handleCloseModal}  handleSubmit={handleSubmit}/>
         <ModalAddTask  show={showAddModal} handleClose={handleCloseAddModal}  handleSubmit={handleSubmitAddModal}/>
    </div>

   
  );
}




