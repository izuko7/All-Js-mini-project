let seconde = 10;
let interval

let btn = document.querySelector('button')
btn.addEventListener('click',start)

let affiche = document.querySelector('p')

function start(){
    affiche.innerHTML = ' ';
    interval = setInterval(decompte,1000)
}

function Stop(){
    clearInterval(interval);
    affiche.innerHTML += 'Stop !';

}

function decompte(){
    seconde--;
    if(seconde == 0){
        Stop();
        seconde = 10;
    } else {
        affiche.innerHTML = seconde + '<br>';
    }
}