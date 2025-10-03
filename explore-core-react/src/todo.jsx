// export default function ToDo({task,isDone}){
//    if (isDone === true) {return(
//         <li> onProcess: {task} </li>
//     )}
//     else{
//         return <li>start learning : {task} </li>

//     }
       
    
// }

// //conditional rendering : 3 ternary
// // condition ?true :false

// export default function ToDo({task,isDone,time =0}){
//     return isDone ? <li>Done : {task} time: {time} </li> :  <li> not Done :{task}</li>
// }


// //conditional rendering : 4 &&


// export default function ToDo({task,isDone,time =0}){
//     return isDone && <li>Done : {task} time: {time} </li>  
// }
//conditional rendering : 5 ||


// export default function ToDo({task,isDone,time =0}){
//     return isDone || <li>Not Done : {task} time: {time} </li>  
// }

// conditinal rendering :6 use variable
 export default function ToDo({task,isDone,time}){

    const displayTime = time? time:100

    let listItem;
    if (isDone === true) {return(
        listItem= <li> Done: {task} time:{displayTime} </li>
     )}
     else{
         listItem=  <li>Pending : {task} </li>

     }

     return listItem
    } 