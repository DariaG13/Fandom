/*** Variables ***/
// HTML constants
const memberList=document.getElementById('member-list');
const addMemberInput=document.getElementById('add-member');
const addMemberButton=document.getElementById('add-member-button');
const startPara=document.getElementById('start-para');
const guessPara=document.getElementById('guess-para');
const startButton=document.getElementById('start-button');
const guessButton=document.getElementById('guess-button');
const wordInput=document.getElementById('word');
const guessInput=document.getElementById('guess');
const mainGameField=document.getElementById('main-game-field');
const lettersField=document.getElementById('letters-field');
const memberTypeInput=document.getElementById('member-type');
const hangman=document.getElementById('hangman');
const hangmanLetters=document.getElementById('hangman-letters');
const turnPara=document.getElementById('turn');
const timePara=document.getElementById('time');
const themeButtons=document.getElementById('themes');
const docBody=document.getElementsByTagName('body')[0];

// Points constants and functions
const guessedLetter=1;
const notGuessedLetter=-0.5;
const guessedPass0=10;
const guessedPass1=8;
const guessedPass2=5;
const guessedPassFirst=15;
const notGuessedPass=-5;
const setterGuessedFirst=-5;
const additionalPrizeForNotGuessing=10;

function setterPrize (currentTurn) {
	return (2*currentTurn)-4;
}

//Time variables
let seconds=0;
let minutes=0;
let hours=0;

// Other variables and constants
let isRoundStarted=false;
const alphabet=['A', 'Ą', 'B', 'C', 'Ć', 'D', 'E', 'Ę', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'Ł', 'M', 'N', 'Ń', 'O', 'Ó', 'P', 'Q', 'R', 'S', 'Ś', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'Ź', 'Ż', 'pomiń'];
let memberType='setter';
let setter='';
let guesser='';
let currentLvl=0;
let currentTurn=1;
let lettersOnTable;
let membersCurrentList;
let currentWord;
let noOneGuessed;
//let arrayOfLetterElements=[];
/*** Variables – end ***/

/*** Functions and event listeners ***/
// Add members to the list – function (EventListener)
addMemberButton.addEventListener('click', function () {
	let value=addMemberInput.value;
	let li=document.createElement('li');
	li.classList.add('member-li');
	li.id=value;
	li.innerHTML='<div class="username">' + value + '</div><div class="points">0</div>';
	memberList.appendChild(li);
	li.addEventListener('click', function () {
		if (memberType=='setter' && setter=='' && !this.classList.contains('has-left')) {
			if (!this.classList.contains('has-set')) {
				if (this.classList.contains('guesser')) {
					this.classList.remove('guesser');
					guesser='';
				}
				this.classList.add('setter');
				setter=this.id;	
			}
		} else if (memberType=='guesser' && guesser=='' && !this.classList.contains('has-left')) {
			if (!this.classList.contains('setter') && !this.classList.contains('has-guessed')) {
				this.classList.add('guesser');
				guesser=this.id;
			}
		} else if (memberType=='left') {
			this.classList.add('has-left');
			this.classList.remove('member-li');
		}
	});
	membersCurrentList=document.getElementsByClassName('member-li');
});

// Function for showing correct input
function changeInput () {
	if (isRoundStarted) {
		guessPara.style.display='block';
		startPara.style.display='none';
		noOneGuessed=true;
	} else {
		guessPara.style.display='none';
		startPara.style.display='block';
	}
}

// Function for starting game and showing the initial word field (EventListener)
startButton.addEventListener('click', function () {
	// Don't run function if there is no setter
	if (setter==='') {
		alert('Nie wybrano zadającego!');
		return;
	}
	// Run actual function
	isRoundStarted=true;
	
	// Add informative class that this person has set a word in a turn
	for (let i=0; i<membersCurrentList.length; i++) {
		if (membersCurrentList[i].classList.contains('setter')) {
			membersCurrentList[i].classList.add('has-set');
		}
	}
	
	changeInput();
	let value=wordInput.value;
	currentWord=value.toUpperCase();
	let words=currentWord.split(' ');
	words.forEach(word => {
		let wordDiv=document.createElement('div');
		wordDiv.classList.add('word-div');
		for (let i=0; i<word.length; i++) {
			let div=document.createElement('div');
			div.classList.add('letter-field');
			if (!(alphabet.includes(word[i]))) {
				div.textContent=word[i];
			} else {
				div.dataset.letter=word[i].toUpperCase();
				div.classList.add('unrevealed');
				div.classList.add('not-a-special-char');
			}
			wordDiv.appendChild(div);
		}
		mainGameField.appendChild(wordDiv);
	});
	showLetters();
	lettersOnTable=document.getElementsByClassName('not-a-special-char');
	mainGameField.classList.add('shown');
});

// Check letters
function checkLetter () {
	if (this.classList.contains('clicked')) {
		console.log('już kliknięto');
		return;
	}
	
	if (guesser=='') {
		alert('Nie wybrano zgadującego!');
		return;
	}

	let gotPoints=0;
	let value=this.textContent;
	let letterIsPresent=false;
	
	if (value=='pomiń') {
		setHasGuessed();
		setCurrentTurn();
		return;
	}
	
	this.classList.add('clicked');
	
	for (let i=0; i<lettersOnTable.length; i++) {
		if (lettersOnTable[i].dataset.letter==value) {
			lettersOnTable[i].textContent=value;
			lettersOnTable[i].classList.add('revealed');
			lettersOnTable[i].classList.remove('unrevealed');
			letterIsPresent=true;
			let hasUnrevealed=false;
			
			//Dodawanie punktów
			gotPoints+=guessedLetter;
			
			for (let j=0; j<lettersOnTable.length; j++) {
				if (lettersOnTable[j].classList.contains('unrevealed')) {
					hasUnrevealed=true;
					break;
				}
			}
			
			if (!hasUnrevealed) {
				alert('Wszystkie litery zostały odgadnięte!');
				let pointsForSetter=setterPrize(currentTurn);
				getPoints(pointsForSetter, setter);
			
				const timeout=setTimeout(cleanRound, 5000);
			}
		}
	}
	
	if (!letterIsPresent) {
		// Wisielec
		changeHangman();
		if (hangmanLetters.textContent=='') {
			hangmanLetters.textContent=value;
		} else {
			hangmanLetters.textContent+=', ' + value;
		}
		
		//Odejmowanie punktów
		gotPoints+=notGuessedLetter;
	}
	
	getPoints(gotPoints, guesser);
	// Tu trzeba zaimplementować usuwanie obecnego zgadującego i dodanie czegoś w stylu "hasGuessed"
	setHasGuessed();
	setCurrentTurn();
	
	if (noOneGuessed) {
		noOneGuessed=false;
	}
}

// Function for guessing
guessButton.addEventListener('click', function () {
	if (guessInput.value.toUpperCase()==currentWord) {
		alert('Gratulacje! To jest poprawne hasło!');
		
		for (let i=0; i<lettersOnTable.length; i++) {
			lettersOnTable[i].textContent=lettersOnTable[i].dataset.letter;
		}
		
		if (noOneGuessed) {
			getPoints(guessedPassFirst, guesser);
			getPoints(setterGuessedFirst, setter);
		} else {
			let guessed=document.getElementsByClassName('revealed').length;
			let guessedPercent=Math.ceil((guessed/lettersOnTable.length)*100);
			
			if (guessedPercent<=30) {
				getPoints(guessedPass0, guesser);
			} else if (guessedPercent>30 && guessedPercent<=70) {
				getPoints(guessedPass1, guesser);
			} else {
				getPoints(guessedPass2, guesser);
			}
			
			let pointsForSetter=setterPrize(currentTurn);
			getPoints(pointsForSetter, setter);
		}
		
		//alert(guessedPercent);
		
		const timeout=setTimeout(cleanRound, 5000);
	} else {
		alert('Źle! To nie jest poprawne hasło!');
		changeHangman();
		getPoints(notGuessedPass, guesser);
	}
	guessInput.value='';
	setHasGuessed();
	setCurrentTurn();
	
	if (noOneGuessed) {
		noOneGuessed=false;
	}
});

// Showing letters in a field
function showLetters () {
	for (let i=0; i<alphabet.length; i++) {
		let letter=document.createElement('span');
		letter.classList.add('button');
		letter.classList.add('letter-button');
		letter.textContent=alphabet[i];
		lettersField.appendChild(letter);
		letter.addEventListener('click', checkLetter);
	}
}

// Set member type to setter or guesser
memberTypeInput.addEventListener('change', function (e) {
	memberType=e.target.value;
});

// Change image in hangman
function changeHangman () {
	if (currentLvl<16) {
		currentLvl++;
		hangman.src='images/wisielec-' + currentLvl + '.png';
		if (currentLvl==16) {
			alert('Przegrana!');
			getPoints(additionalPrizeForNotGuessing, setter);
			const timeout=setTimeout(cleanRound, 5000);
		}
	}
}

// Set has-guessed class when a guess is made
function setHasGuessed () {
	for (let i=0; i<membersCurrentList.length; i++) {
		if (membersCurrentList[i].classList.contains('guesser')) {
			membersCurrentList[i].classList.add('has-guessed');
			membersCurrentList[i].classList.remove('guesser');
		}
	}
	guesser='';
}

// Clean current round when a word is guessed
function cleanRound () {
	let allHaveSet=true;
	
	for (let i=0; i<membersCurrentList.length; i++) {
		if (membersCurrentList[i].classList.contains('setter')) {
			membersCurrentList[i].classList.remove('setter');
		}
		
		if (!membersCurrentList[i].classList.contains('has-set')) {
			allHaveSet=false;
		}
	}
	
	if (allHaveSet) {
		for (let i=0; i<membersCurrentList.length; i++) {
			membersCurrentList[i].classList.remove('has-set');
		}
		alert('Kolejka skończona!');
	}
	
	for (let i=0; i<membersCurrentList.length; i++) {
			membersCurrentList[i].classList.remove('has-guessed');
	}
	
	setter='';
	currentTurn=1;
	turn.textContent='Obecna tura: ' + currentTurn;
	currentLvl=-1;
	changeHangman();
	hangmanLetters.textContent='';
	isRoundStarted=false;
	changeInput();
	mainGameField.innerHTML='';
	lettersField.innerHTML='';
	mainGameField.classList.remove('shown');
}

// Set correct turn
function setCurrentTurn() {
	let isTurnFinished=true;
	for (let i=0; i<membersCurrentList.length; i++) {
		if (!membersCurrentList[i].classList.contains('setter') && !membersCurrentList[i].classList.contains('has-guessed')) {
			isTurnFinished=false;
		}
	}
	
	//alert(isTurnFinished);
	if (isTurnFinished) {
		for (let i=0; i<membersCurrentList.length; i++) {
			membersCurrentList[i].classList.remove('has-guessed');
		}
		if (isRoundStarted) {
			currentTurn++;
			turn.textContent='Obecna tura: ' + currentTurn;
		}
	}
}

function getPoints (value, type) {
	for (let i=0; i<membersCurrentList.length; i++) {
		if (membersCurrentList[i].id==type) {
			let pointsChild = membersCurrentList[i].lastElementChild;
			//alert(pointsChild.textContent);
			let currentPoints=Number(pointsChild.textContent);
			currentPoints+=value;
			pointsChild.textContent=currentPoints;
		}
	}
}

// Timer
function timer () {
	if (seconds<59) {
		seconds++;
	} else {
		seconds=0;
		if (minutes<59) {
			minutes++;
		} else {
			minutes=0;
			hours++;
		}
	}
	
	let secondsString=seconds.toString();
	let minutesString=minutes.toString();
	let hoursString=hours.toString();
	
	if (seconds<10) {
		secondsString=0+secondsString;
	}
	
	if (minutes<10) {
		minutesString=0+minutesString;
	}
	
	if (hours<10) {
		hoursString=0+hoursString;
	}
	
	timePara.textContent='Czas: ' + hoursString + ':' + minutesString + ':' + secondsString;
}

// Themes
themeButtons.childNodes.forEach(theme => {
		theme.addEventListener('click', function () {
			docBody.id=theme.dataset.theme+'-theme';
		});
	});

/*** Functions and event listeners – end ***/

/*** Main config of the game ***/
// Initialize showing correct input
changeInput();
turn.textContent='Obecna tura: ' + currentTurn;
const gameTimer=setInterval(timer, 1000);
/*** Main config of the game – end ***/