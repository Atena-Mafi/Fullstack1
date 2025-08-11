import { useState } from 'react';
import {Button,Modal }from 'react-bootstrap';
import '../style/ModalTask.css'

 export function ModalDeleteTask({handleClose,show}) {


  return (
    <>
      <Modal show={show} onHide={handleClose} centered className='total'>
        <Modal.Header closeButton  className='modalHeader'>
          <Modal.Title className='title'>Are you sure?</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{backgroundColor:"#DFE8EF" ,height:"50px"}} >
            
          <p style={{color:"#8D959E"}}  className="ms-3">This task will be deleted premanently.</p>
        </Modal.Body>
        <Modal.Footer style={{backgroundColor:"#DFE8EF"}} className='footer d-flex justify-content-end'>

          <Button variant="secondary" onClick={handleClose}  style={{backgroundColor:"#DFE8EF"}} className='bttn'>
           Cancel
          </Button>
      
           <Button variant="secondary" onClick={handleClose}  className='btn me'>
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

