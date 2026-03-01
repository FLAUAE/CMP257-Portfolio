const btn = document.querySelector("#translateBtn");
let intro = document.getElementById("intro");

function translate(){
    let a = document.createElement("p");
    a.textContent = "السلام عليكم، اسمي فيصل";
    intro.innerHTML = "";
    intro.appendChild(a);
}


btn.addEventListener("click", translate)

let show = document.getElementById("ctsm");

function showMore(){
    let myHobbies = document.createElement("p");
    myHobbies.textContent = "Mexican Food";
    show.innerHTML = "";
    show.textContent = myHobbies.textContent;
}

show.addEventListener('click', showMore)