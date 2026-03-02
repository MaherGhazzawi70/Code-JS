const number = document.getElementById("number");
const ul = document.getElementById("ul");
const form = document.getElementById("to-do-container");
const submitBtn = document.getElementById("submitBtn");
let Index = 0;
let ToDo = "";
function add(){
   Index++;
   number.textContent = Index; 
}
function minus(){
    Index--;
    number.textContent = Index;
}
function reset(){
    Index = 0;
    number.textContent = Index;
}

function ToDoDisplay(){
    form.addEventListener("submit",(e) => {
        e.preventDefault();
        ToDo = e.target.querySelector("input").value;
        const newDiv = document.createElement("div");
        document.body.appendChild(newDiv);
        newDiv.className = "ToDo";
        newDiv.innerHTML = `<ul class="ul">
        <li id="RemoveList">${ToDo}</li>
        </ul>`;
        const Remove = document.getElementById("RemoveList");
        Remove.addEventListener("click",() =>{
            newDiv.classList.toggle("active");
        })  
    })
}
ToDoDisplay();


