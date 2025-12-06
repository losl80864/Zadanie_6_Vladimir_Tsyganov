let images = ["img.jpg", "img2.jpg", "img3.jpg", "img4.jpg"];

let index = 0;
let btn = document.querySelector("button");
let frame = document.getElementById("frame");

btn.addEventListener("click", function(){
    index = index + 1
    if (index > 3){
        index = 0
    }
    slide.src = images[index];
})
