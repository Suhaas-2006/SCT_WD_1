const counts =

document

.querySelectorAll(

".count"

);

counts.forEach(

(counter)=>{

counter.innerText=0;

function update(){

let target=

+counter

.dataset

.target;

let value=

+counter

.innerText;

let increment=

target/60;

if(

value<target

){

counter

.innerText=

Math

.ceil(

value+

increment

);

setTimeout(

update,

30

);

}

else{

counter

.innerText=

target;

}

}

update();

}

);

window

.addEventListener(

"scroll",

()=>{

let scroll=

document

.documentElement

.scrollTop;

let height=

document

.documentElement

.scrollHeight

-

document

.documentElement

.clientHeight;

let progress=

(scroll/height)

*100;

document

.querySelector(

".progress"

)

.style

.width=

progress

+"%";

}

);
// Mouse Glow Effect

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    if(glow){

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    }

});


// Scroll Reveal Animation

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((section)=>{

    section.classList.add("hidden");

    observer.observe(section);

}); 