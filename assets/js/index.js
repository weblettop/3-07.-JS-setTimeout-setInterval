'use strict'
//setInterval
function printerNumbers(from, to, interval) {
  const timer = setInterval(() => {
    console.log(from)
    if (from === to) {
      clearInterval(timer)
    }
    from++
  }, interval)
}
printerNumbers(2, 7, 1000)

//рукурсивний setTimeout
function printerNumbers1(from, to, interval) {
  function go() {
    console.log(from)
    if (from < to) {
      from++
      setTimeout(go, interval)
    }
  }
  go()
}
printerNumbers1(10, 15, 500)

//2. *Виводити посилання через певний час після завантаження сторінки.
// Поки посилання не відображається, на його місці виводити зворотній відлік
// "Зачекайте хвилин:секунд".

// створюємо текстовий блок

document.body.append(
  Object.assign(document.createElement('div'), {
    className: 'time',
    style: 'color:green; font-size:100px; text-align:center;margin-top:20vh;',
  })
)

// ефект набору тексту
const message = 'Зачекайте'
let index = 0
function type() {
  document.querySelector('.time').textContent = message.slice(0, index++)
  if (index <= message.length) setTimeout(type, 100)
}
type()

// створюємо іконку
const heart = Object.assign(document.createElement('div'), {
  className: 'heartPulsse',
  style: 'color:green;font-size:100px;margin-top:20px;text-align:center;',
  innerHTML: '<i class="fa-solid fa-heart" aria-hidden="true"></i>',
})

document.body.append(heart)

// накладаємо пульсацію
let grow = true
function heatPulse() {
  const icon = heart.querySelector('i')
  icon.style.transform = grow ? 'scale(1.2)' : 'scale(1.0)'
  icon.style.transition = 'transform 0.3s ease'
  grow = !grow
  setTimeout(heatPulse, 500)
}
heatPulse()

// таймер зворотнього відліку
let time = 10
const timeDiv = document.querySelector('.time')

function upDateTime() {
  const minute = String(Math.floor(time / 60)).padStart(2, '0')
  const sec = String(Math.floor(time % 60)).padStart(2, '0')
  timeDiv.textContent = `${message} ${minute} : ${sec}`
  time--
  if (time <= 0) {
    clearInterval(interval)
    timeDiv.textContent = 'Готово!'
    heart.style.color = 'red'
  }
}

const interval = setInterval(upDateTime, 1000)
