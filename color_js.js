let btn1=document.getElementById("btn1");
let btn2=document.getElementById("btn2");
let copydiv=document.getElementById("copy_code");
let rgb1="#ed5757";
let rgb2="#dcbd42";

const hexvalues=()=>{
    let hex_code="0123456789abcdef";
    colour="#";
    for(let i=0;i<6;i++)
    {
        colour=colour+hex_code[Math.floor(Math.random()*16)];
    }
    return colour;
};

const change_Bg = () => {
    document.body.style.backgroundImage =`linear-gradient(to right, ${rgb1}, ${rgb2})`;
    copydiv.innerHTML=`backgroundImage:linear-gradient(${rgb1},${rgb2})`;
    btn1.style.backgroundColor = rgb1;
    btn2.style.backgroundColor = rgb2;
};

const handlebtn1 = () => {
    rgb1=hexvalues();
    btn1.innerText=rgb1;
    change_Bg();
};
const handlebtn2 = () => {
    rgb2=hexvalues();
    btn2.innerText=rgb2;
    change_Bg();
};

btn1.addEventListener("click",handlebtn1);
btn2.addEventListener("click",handlebtn2);

copydiv.addEventListener("click",()=>{
    navigator.clipboard.writeText(copydiv.innerText);
});