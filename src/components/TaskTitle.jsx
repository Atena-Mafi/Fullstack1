 import { useLocation } from "react-router-dom"
 import '../style/TasksTitle.css'

 export function TaskTitle(){

 const location=useLocation();
 
const titles={
'/':"All Tasks" ,
 '/important' :"Important Tasks",
'/completed': "Completed Tasks",
'/uncompleted':"Uncompleted Tasks",
 '/secondary': "Secondary Tasks",
'/main': "Main Tasks",
};

const currentLocation=titles[location.pathname] || "Tasks";

    return(

    <div className="title container">

        <h1 className="title-text" >{currentLocation}</h1>
    </div>
    )
};