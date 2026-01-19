let inputBox = document.querySelector(".inputBox");
let editBtn = document.querySelector(".editBtn");
let UL = document.querySelector(".UL");
let countli = document.querySelector(".countLi");

let todos = JSON.parse(localStorage.getItem("saveTodo")) || [];

let isEdit = false;
let editIndex = null;
let checkCount = 0;

/* show saved todos */
function showTodos() {
    UL.innerHTML = "";

    todos.forEach((todo, index) => {
        let li = document.createElement("li");
        li.classList.add("TodoLI")

        let check = document.createElement("input");
        check.type = "checkbox";
        check.addEventListener("click", ()=>{
        if(check.checked){
checkCount++;
        }else{
            checkCount--;
        }
        updateCount();
    });
        li.appendChild(check);

        let span = document.createElement("span");
        span.innerText = todo;
        li.appendChild(span);

        let edit = document.createElement("button");
        edit.innerText = "Edit";
        edit.classList.add("edit");
        li.appendChild(edit);

        let del = document.createElement("button");
        del.innerText = "Del";
        del.classList.add("Del");
        li.appendChild(del);

        UL.appendChild(li);

        edit.addEventListener("click", () => {
            inputBox.value = todo;
            isEdit = true;
            editIndex = index;
            editBtn.innerText = "Update";
        });

        del.addEventListener("click", () => {
            todos.splice(index, 1);
            localStorage.setItem("saveTodo", JSON.stringify(todos));
            showTodos();
        });
    });
     updateCount();
}

function creatTodo() {
    let value = inputBox.value.trim();
    if (value === "") return;

    if (isEdit) {
        todos[editIndex] = value;
        isEdit = false;
        editIndex = null;
        editBtn.innerText = "Add";
    } else {
        todos.push(value);
    }

    localStorage.setItem("saveTodo", JSON.stringify(todos));
    inputBox.value = "";
    showTodos();
}

editBtn.addEventListener("click", creatTodo);
showTodos();

// clear all li 


function updateCount(){
    let totalCount = UL.querySelectorAll("li").length;
    countli.innerText = `you have ${totalCount-checkCount} pending task`;
}

let Clear = document.querySelector(".clear"); 

Clear.addEventListener("click", () => {
todos = [];
localStorage.removeItem("saveTodo");
showTodos();
});
