let input = document.querySelector(".box input");
let btn = document.querySelector(".btn");
let list = document.querySelector(".list");

btn.addEventListener("click", () => {
    let task = input.value;

    if (task === "") {
        alert("Please enter the task");
        return;
    }

    let li = document.createElement("li");
    li.innerText = task;

   

    let dltbtn = document.createElement("button");
    dltbtn.innerText = "Delete";

    dltbtn.addEventListener("click", () => {
        li.remove();
    });
     
    let btncom=document.createElement("button");
    btncom.innerText="complit";
    btncom.addEventListener("click",()=>{
        dltbtn.remove();
    })


    li.append(dltbtn);
    li.append(btncom);
    list.append(li);

    input.value = ""; // clear input
});