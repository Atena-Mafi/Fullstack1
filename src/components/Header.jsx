 
 import{Nav ,Form ,Button} from 'react-bootstrap'
 import '../style/Header.css'

 const today=new Date();

 const year=today.getFullYear();
 const month=today.toLocaleDateString("en-US",{  month:"long", })
 const day=today.getDate();

 const showDate=`${year}, ${month} ${day}`;
 export function Header (){

    return(

    <div  className='container'>
  <Form className="form">
            <Form.Control
              type="search"
              placeholder="Search task"
              className=" search-input"
              aria-label="Search"
              style={{color:" #CCD5DA"}}
            />
         <i className="bi bi-search"></i>
          </Form>

     <div className='show-date'>
        <p style={{fontWeight:"bold"}} className='d-lg-none'>TO-DO LIST</p>
        <p style={{color:"#A0A9B1"}} className='date'>{showDate}</p>
     </div>
      <Button className='add-task-btn' variant="secondary" style={{backgroundColor:"#7E4AF1"}}>Add new task</Button>

    </div>
    )
}