function showWeather (city, temperature) {
  console.log(`Сейчас в ${city} температура – ${temperature} градуса по Цельсию`);
}

showWeather("Юхари-Стале", 2);


const SPEED_OF_LIGHT = 299792458;
function checkSpeed (speed) {
  if (speed > SPEED_OF_LIGHT) {
    console.log("Сверхсветовая скорость");
  } else if (speed < SPEED_OF_LIGHT) {
    console.log("Субсветовая скорость");
  } else {
    console.log("Скорость света");}
}

checkSpeed(300000000);
checkSpeed(299792458);
checkSpeed(299792457);

const product = "iPhone 18 Pro Max Burgundy";
const price = "129990";
function buyProduct(budget) {
  if (budget >= price) {
    console.log(`${product} приобретен. Спасибо за покупку!`);
  } else {
    console.log(`Вам не хватает ${price - budget}$, пополните баланс`);
  }
}

buyProduct(130000);


const playerColor = "Белые";
const playerCount = 2;
const turnTime = 60;
function showGameInfo() {
  console.log(`Игра в шашки: участвуют ${playerCount} игрока. Твой цвет – ${playerColor}. Время на один ход: ${turnTime} секунд.`);
}

showGameInfo ();
