let inp = document.getElementById('inp');
let taskList = document.getElementById('task-list');
let add = document.getElementById('add');

function addtask(){
    let inpvalue = inp.value;
    if(!inpvalue ){
        alert("you must add value");
    }
    else{
        let li=document.createElement("li");
        let span =document.createElement("span");

        li.innerHTML=inpvalue;
        taskList.appendChild(li);

        span.innerHTML="&times;";
         li.appendChild(span);
    }
    inp.value="";


}
add.addEventListener("click", addtask);
taskList.addEventListener("click",function(e){
    if(e.target==="LI")
    {
        e.target.classlist.toggle("checked");
    }
})

