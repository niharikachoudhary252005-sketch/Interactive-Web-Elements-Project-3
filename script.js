// 1. DARK MODE ka button
const themeBtn = document.getElementById('themeBtn');
const body = document.body;

themeBtn.addEventListener('click',() =>  {
    body.classList.toggle('dark-mode');


    //Button ka text change ho jaye
    if(body.classList.contains('dark-mode')) {
        themeBtn.textContent='Light Mode';
    } else {
        themeBtn.textContent='Dark Mode';
    }

});

//2 .Like Button ka counter
let count=0;
const likeBtn = document.getElementById('likeBtn');
const countSpan = document.getElementById('count');

likeBtn.addEventListener('click' , () => {
    count++;
    countSpan.textContent=count;
});