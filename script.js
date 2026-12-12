const input = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#list");

const count = document.querySelector("#count");
const empty = document.querySelector("#empty");

let currentFilter = "all";


// اضافة مهمة جديدة

function addTask(){

    let text = input.value.trim();

    if(text === ""){
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = text;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.className = "delete-btn";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btn);

    list.appendChild(li);

    input.value = "";
    input.focus();

    updateList();
}


addBtn.addEventListener("click", addTask);


// الاضافة عن طريق زر enter

input.addEventListener("keydown", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});


// حذف المهمة او تحديد انها خلصت

list.addEventListener("click", function(e){

    if(e.target.classList.contains("delete-btn")){
        e.target.closest("li").remove();
    }

    if(e.target.type === "checkbox"){
        e.target.closest("li").classList.toggle("completed");
    }

    updateList();

});


// عرض كل المهام

document.querySelector("#all").addEventListener("click", function(){

    currentFilter = "all";
    updateList();

});


// عرض المهام الي لسا ما خلصت

document.querySelector("#active").addEventListener("click", function(){

    currentFilter = "active";
    updateList();

});


// عرض المهام المكتملة

document.querySelector("#completed").addEventListener("click", function(){

    currentFilter = "completed";
    updateList();

});


// حذف كل المهام المكتملة

document.querySelector("#clearBtn").addEventListener("click", function(){

    const items = list.querySelectorAll(".completed");

    for(let item of items){
        item.remove();
    }

    updateList();

});


// تحديث العداد وعرض المهام حسب الفلتر

function updateList(){

    const items = list.querySelectorAll("li");

    let remaining = 0;
    let visible = 0;

    for(let item of items){

        let done = item.classList.contains("completed");

        if(!done){
            remaining++;
        }

        item.classList.remove("hidden");

        if(currentFilter === "active" && done){
            item.classList.add("hidden");
        }

        if(currentFilter === "completed" && !done){
            item.classList.add("hidden");
        }

        if(!item.classList.contains("hidden")){
            visible++;
        }

    }

    count.textContent = remaining;

    // لو القائمة فاضية بنظهر الرسالة

    if(visible === 0){

        empty.style.display = "block";

        if(items.length === 0){
            empty.querySelector("p").textContent =
                "No tasks yet. Add one above!";
        }else{
            empty.querySelector("p").textContent =
                "No tasks in this list.";
        }

    }else{
        empty.style.display = "none";
    }

    // تغيير لون زر الفلتر المحدد

    const buttons = document.querySelectorAll(".filters button");

    for(let btn of buttons){
        btn.classList.remove("selected");
    }

    document.getElementById(currentFilter).classList.add("selected");

}