import { useState } from 'react';
import {Button,Form,Modal }from 'react-bootstrap';
import '../style/ModalTask.css'

 export function ModalAddTask({handleClose,handleSubmit,show}) {

const[inputVal,setInputVal]=useState("");

const onSubmit=()=>{

  if(inputVal.trim()){
    handleSubmit(inputVal);
    setInputVal("");
    handleClose();
  }
}


  return (
    <>
      <Modal show={show} onHide={handleClose} centered className='total'>
        <Modal.Header closeButton  className='modalHeader'>
          <Modal.Title className='title'>Create new directory</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{backgroundColor:"#DFE8EF" ,height:"100px"}} >
          <Form>
            <Form.Group className="mb-3" controlId="textTask">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter a directory name"
            
                  value={inputVal}
                onChange={(e)=>setInputVal(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{backgroundColor:"#DFE8EF"}} className='footer'>
          <Button variant="secondary" onClick={onSubmit}  className='btn'>
          Create
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

