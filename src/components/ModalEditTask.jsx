import { useState } from 'react';
import {Button,Form,Modal }from 'react-bootstrap';
import '../style/ModalTask.css'

 export function ModalEditTask({handleClose,handleSubmit,show}) {

const[inputValue,setInputValue]=useState("");

const onSubmit=()=>{

  if(inputValue.trim()){
    handleSubmit(inputValue);
    handleClose();
  }
}


  return (
    <>
      <Modal show={show} onHide={handleClose}  centered className='total'>
        <Modal.Header closeButton className='modalHeader'>
          <Modal.Title className='title'>Edit directory name</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{backgroundColor:"#DFE8EF" ,height:"100px"}} >
          <Form>
            <Form.Group className="mb-3 " controlId="textTask">
              <Form.Label >Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Text"
                autoFocus
                  value={inputValue}
                onChange={(e)=>setInputValue(e.target.value)}
                
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{backgroundColor:"#DFE8EF"}} className='footer'>
          <Button  onClick={onSubmit} className='btn' >
           Edit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

