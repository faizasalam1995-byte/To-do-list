function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value;
// Add task
    if(value === ""){
        alert("please enter a task");
        return;
    }
// create elements
let li = document.createElement("li")// paragraph  heading kchhbh elemnt createkrne k lye ye use krege agr html m li nh likha hai tu
    

// set text
li.innerText = value;

//create Delete button
let btn = document.createElement("button");
btn.innerText = "Delete"

//events on button
btn.onclick = function(){
    li.remove();
}
// append button li peda krna bnana
li.appendChild(btn);

//append li into list

document.getElementById("list").appendChild(li);


//clear input

input.value = ""

// show all task buttons(traversal method)

}

function showAll() {
    let parent = document.getElementById("list");
    let item = parent.children;

    for (let i = 0; i < item.length; i++){
        console.log(item[i].innerText)
    }
}