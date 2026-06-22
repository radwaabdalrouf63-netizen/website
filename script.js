let title = document.getElementById("title");
let hobbyInput = document.getElementById("hobbyInput");
let addBtn = document.getElementById("addBtn");
let message = document.getElementById("message");
let hobbyCount = document.getElementById("hobbyCount");
let hobbyList = document.getElementById("hobbyList");

let count = 0;
addBtn.addEventListener("click", function(){
    let hobbyText = hobbyInput.value;
    if (hobbyText === "") {
        message.textContent = "Please Enter New Hobby";
        return;
        
    }
     let li = document.createElement("li");
     
    let hobbySpan = document.createElement("span");
    hobbySpan.textContent = hobbyText;
    let noteInput = document.createElement("input");
    noteInput.type = "text";
    noteInput.placeholder = "Add a note";

     let deleteBtn = document.createElement("button");
     deleteBtn.textContent = "Delete";



     li.appendChild(hobbySpan);
     li.appendChild(noteInput);
     li.appendChild(deleteBtn);
     hobbyList.appendChild(li);

     count++;
     hobbyCount.textContent=count;
     message.textContent="Hobby Added Successfully";

     hobbyInput.value = "";

     deleteBtn.addEventListener("click",function(){
        li.remove();
        count--;
        hobbyCount.textContent = count;
        message.textContent = "Hobby Deleted";
     });
    });