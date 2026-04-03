function createNavButtons(){
    const nav = document.getElementById('taskNav');
for(let i = 1; i <= 12; i++){
    const btn = document.createElement('button');
    btn.className = 'task-btn';
    btn.textContent = `Задание${i}`;
    btn.onclick = () => showTask(i);
    nav.appendChild(btn);
}
showTask(1);
}

function showTask(taskNumber) {
    const allTask = document.querySelectorAll('.task');

    allTask.forEach(task=> {
        task.classList.remove('active');
    })
const curentTask = document.getElementById(`task${taskNumber}`);
curentTask.classList.add('active');
}
document.getElementById('showContactBtn').addEventListener('click' , () =>{
    document.getElementById('contact').classList.remove('hidden')
})

let clickCount = 0;
document.getElementById('clickBtn').addEventListener('click', () => {
    clickCount++;
    document.getElementById('counter').textContent = clickCount;
});

document.getElementById('resentBtn').addEventListener('click', () => {
    clickCount = 0;
    document.getElementById('counter').textContent = clickCount;
});

const quotes = [
    "Надо любить жизнь больше, чем смысл жизни» — Фёдор Достоевский",
    "Человек рождается жить, а не готовиться к жизни» — Борис Пастернак",
    "Живи так, словно умрёшь завтра. Учись так, будто проживёшь вечно» — Махатма Ганди"
];

document.getElementById('newQuoteBtn').addEventListener('click',()=>{
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    document.getElementById('quote').textContent = randomQuote;

});



document.getElementById('addTaskBtn').addEventListener('click',() =>{
    const input = document.getElementById('taskInput');
    const text = input.value.trim();

    if (text) {
        const li = document.createElement('li');
        li.textContent = text;
        document.getElementById('taskList').appendChild(li);
        input.value = '';
    }
});

document.getElementById('addTaskBtn5').addEventListener('click', () => {
    const input = document.getElementById('taskInput5');
    const text =  input.value.trim();

    if (text) {
        const li = document.createElement('li');
        li.textContent = text + '';

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Удалить';
        delBtn.style.marginLeft = '10 px';
        delBtn.style.background = '#e74c3c'

        delBtn.onclick = () => li.remove();
        li.appendChild(delBtn);

        document.getElementById('taskList5').appendChild(li);
        input.value = '';

    }

})

document.getElementById('calcBtn').addEventListener('click', () => {
    const a = parseFloat(document.getElementById('num1').value);
    const b = parseFloat(document.getElementById('num1').value);
    const op = document.getElementById('operator').value;
    let result;

    if(isNaN(a) || isNaN(b)){
        document.getElementById('calcResult').textContent = 'Введите числа!';
        return;
    }

    switch(op){
        case '+': result = a + b; break;
        case '-': result = a + b; break;
        case '*': result = a + b; break;
        case '/':
            if(b !==0) {
                result = a/b;
            } else {
                result = 'Ошибка: деление на 0';
            }
            break;
    }
    document.getElementById('calcResult').textContent = `Результат: ${result}`;
})




createNavButtons();
