let listInputEL =  document.getElementById("listInput");
let warntextEl = document.getElementById("warntext");
let rootEl = document.getElementById("root");

function getDataFromStorage(){
    let data  = localStorage.getItem("mylist");
    if(data === null){
        return [];
    }
    else{
        return JSON.parse(data);
    }
}

let arrOfItems = getDataFromStorage();



function changeStatus(ischecked, titleL){

    let myTitle = document.getElementById(titleL);
    let todoID = titleL.slice(5);

    for(each of arrOfItems){
        if(each.id == todoID){
            if(each.isChecked){
                each.isChecked = false;
            }
            else{
                each.isChecked = true;
            }
        }
    }

    if(ischecked){
        myTitle.style.textDecoration = "line-through";
    }
    else{
        myTitle.style.textDecoration = "none";
    }
}


function createAndAppendtodo(todo){

    let checkboxId =  "checkbox" + todo.id;
    let titleElID = "title" + todo.id;
    let deletebuttonID = "Delete" + todo.id;


    let listItemcont = document.createElement("li");
    listItemcont.classList.add("list-cont-items");
    rootEl.appendChild(listItemcont);

    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.id = checkboxId;
    checkboxEl.style.accentColor = "maroon";
    if(todo.isChecked){
        checkboxEl.checked = true;
    }
    checkboxEl.onclick = function(){
        changeStatus(checkboxEl.checked,titleElID);
    }
    listItemcont.appendChild(checkboxEl);

    let labelEL = document.createElement('label');
    labelEL.htmlFor = checkboxId;
    listItemcont.appendChild(labelEL);

    let labelText = document.createElement("h3");
    labelEL.appendChild(labelText);
    labelText.id = titleElID;
    if(todo.isChecked){
        labelText.style.textDecoration = "line-through";
    }
    labelText.textContent = todo.title;

    let DeleteBT = document.createElement("button");
    DeleteBT.classList.add("deletebt");
    DeleteBT.id = deletebuttonID;
    DeleteBT.onclick = function(){
        rootEl.removeChild(listItemcont);
        let id = deletebuttonID.slice(6);
        let index = arrOfItems.findIndex(each => each.id == id);
        arrOfItems.splice(index,1);

    }
    labelEL.appendChild(DeleteBT);

    let iconEL = document.createElement("i");
    iconEL.classList.add("fa-solid","fa-trash","fa-shake");
    iconEL.style.color = "white";
    iconEL.style.fontSize = "20px";
    DeleteBT.appendChild(iconEL);

}

function addItems(){

    if(listInputEL.value == ""){
        warntextEl.textContent = "Please enter valid input";
    }
    else{
        let newTodoList = {
            id: Date.now(),
            title: listInputEL.value,
            isChecked : false,
        }
        arrOfItems.push(newTodoList);
        createAndAppendtodo(newTodoList);
        listInputEL.value = "";
        warntextEl.textContent = "";
    }
}

function onSaveData(){
    localStorage.setItem("mylist",JSON.stringify(arrOfItems));
}


for(each of arrOfItems){
    createAndAppendtodo(each);
}

