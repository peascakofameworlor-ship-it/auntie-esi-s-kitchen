const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

//2. Mobile menu: show and hide the links
const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function(){
    nav.classList.toggle("open");
    if (nav.classList.contains("open")){
        menuButton.textContent = "Close";
    }else{
        menuButton.textContent = "Menu";
    }
});

//3. Dark mode
const themeButton = document.querySelector("#theme-button");

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
    themeButton.textContent = "Light mode";
}

themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")){
        themeButton.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    }else {
        themeButton.textContent = "Dark mode";
        localStorage.setItem("theme", "light")
    }
});



// changing Eyebrow to greeting 
const greeting = document.querySelector("#greeting");
const hours = new Date().getHours();

if (hours >= 5 && hours <12 ){ 
    greeting.textContent ="Good Morning,";
    document.body.style.backgroundColor = "lightblue";
}
else if(hours >= 12 && hours < 17){
    greeting.textContent = "Good Afternoon,";
    
}
else if(hours >= 17 && hours < 21){
    greeting.textContent = "Good Evening,";
   // document.body.style.backgroundColor = "purple";
}
else {
    greeting.textContent = "Good Night";
    document.body.style.backgroundColor = "";
}