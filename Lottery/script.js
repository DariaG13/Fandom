// Zmienne
const wheel=document.getElementById('wheel');
const losyLista=document.getElementById('losy-lista');
const nagrodyLista=document.getElementById('nagrody-lista');
const guzik=document.getElementById('guzik');
let numery=[];
let nagrody=[];
let running=false;

// Funkcja na generowanie koła
function generateWheelParts (contents) {
    let rotateAngle=(360/contents.length);
    let skewAngle=90-rotateAngle;
    for (let i=0; i<contents.length; i++) {
        let myDiv=document.createElement("div");
        myDiv.className="slice";
        myDiv.style.transform="rotate("+(i-0.5)*rotateAngle+"deg) skewY("+(-1)*skewAngle+"deg)";
        myDiv.id=contents[i];
        let para=document.createElement("p");
        para.style.transform="skewY("+skewAngle+"deg) rotate("+(rotateAngle*0.5)+"deg)";
        para.textContent=contents[i];
        myDiv.appendChild(para);
        wheel.appendChild(myDiv);
    }
}

// Funkcja na generowanie losowego numeru (naturalnego!)
function randomNumber (min=0, max=1) {
    return Math.floor(Math.random()*(max-min+1)+min);
}

// Funkcja na losowanie odpowiedniego losu, zakręcenie kołem i zapisanie nagrody
function chooseTicket (contents, prize) {
    // Wylosowanie zwycięzcy
    let winningTicket=randomNumber(0, contents.length-1);

    // Transformacja koła
    wheel.style.transition="5s ease-in-out";
    let angle=(360*randomNumber(1,20)+(360/contents.length)*winningTicket)*(-1);
    wheel.style.transform="rotate("+angle+"deg)";

    // Wpisanie nagrody i podświetlenie losu po timeoucie

    setTimeout(() => {
        document.getElementById(contents[winningTicket]).classList.add("winner");
        li=document.createElement('li');
        li.textContent=document.getElementById(contents[winningTicket]+"-lista").textContent+": "+prize+" pkt";
        nagrodyLista.appendChild(li);
        document.getElementById(contents[winningTicket]+"-lista").remove();
    }, "6000");

    return winningTicket;
}

// zapisanie listy numberów i wygenerowanie początkowego koła
addEventListener("DOMContentLoaded", (event) => {
    losy.forEach( l => {
        let li=document.createElement('li');
        li.textContent=l[0]+": "+l[1];
        li.id=l[0]+"-lista";
        losyLista.appendChild(li);
        numery.push(l[0]);
    });

    generateWheelParts(numery);

    let liczba=numery.length;

    if (liczba==2 || liczba==3) {
        nagrody=[5];
    } else if (liczba==4 || liczba==5) {
        nagrody=[2,5];
    } else if (liczba==6 || liczba==7) {
        nagrody=[2,2,5];
    } else if (liczba==8 || liczba==9) {
        nagrody=[2,2,2,5];
    } else if (liczba>=10) {
        let pocieszenia=Math.floor(liczba/2)-4;
        nagrody=[5,5,5,15];
        for (let i=0; i<pocieszenia; i++) {
            nagrody.unshift(1);
        }
    }

    console.log(nagrody);
});

guzik.addEventListener("click", (event) => {
    if (!running) {
        if (nagrody.length<1) {
            alert('Brak nagród do wylosowania!');
        } else {
            running=true;
            winningTicket=chooseTicket(numery, nagrody[0]);

            setTimeout(() => {
                let numeryBackup=numery;
                numery=[];
                for (let i=0; i<numeryBackup.length; i++) {
                    if (i!==winningTicket) {
                        numery.push(numeryBackup[i]);
                    }
                }
                wheel.innerHTML="";
                wheel.style.transition="0s";
                wheel.style.transform="rotate(0deg)";
                generateWheelParts(numery);
                nagrody.shift();
                running=false;
            }, "10000");
        }
    }
})