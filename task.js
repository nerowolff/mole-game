const counter = () => {
    let result = 0;
    return () => {
        return ++result;
    }
}

niceClick = counter();
missClick = counter();

const deadCounter = document.getElementById("dead");
const lostCounter = document.getElementById("lost");


holes = document.querySelectorAll('.hole');

holes.forEach(hole => {
    hole.addEventListener("click", ()=>{
        if(hole.classList.contains("hole_has-mole")){
            const count = niceClick();
            deadCounter.textContent = count;
        }
        else {
            const count = missClick();
            lostCounter.textContent = count;
        }
    })
});
