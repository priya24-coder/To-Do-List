const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("You must write something");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li); //display the list
        let span = document.createElement("span"); // cross mark
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = ""; //remove the text from input box 
    saveData();
}


listContainer.addEventListener("click", function(e){  //mark task as done or undone
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    } 
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }

}, false);

function saveData(){                 //store the task on the page even if the page is refreshed
 localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();