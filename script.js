const list = document.getElementById("list");
const addTaskbtn= document.getElementById("addTask");
const newTaskInput= document.getElementById("newTask");



addTaskbtn.addEventListener("click", ()=>{

let newList = document.createElement("li");
let deleteBtn = document.createElement("button");
deleteBtn.className = "deletebtn";
 


if(newTaskInput.value === ""){ 
 

       alert("you did not write");
}else {
          newList.textContent = newTaskInput.value;
          deleteBtn.textContent = "X";


                    list.appendChild(newList);
                    newList.appendChild(deleteBtn);
}

 

});

list.addEventListener("click", (e) => { 
          
      if (e.target.classList.contains("deletebtn")) {
 
          e.target.parentElement.remove();
      }
 
 })