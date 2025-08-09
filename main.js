"use strict";

// табы
const knopki = document.querySelector(".knopki");
const links = document.querySelectorAll(".nav__link");
const block = document.querySelectorAll(".block");

knopki.addEventListener("click", function (e) {

    if(e.target === knopki) {
        return;
    }

    links.forEach((el) => {
        el.classList.remove("link-active");
    });

    block.forEach((item) => {
        item.classList.add("hidden");
    });

    if(e.target.classList.contains("nav__link")) {
        e.target.classList.add("link-active");
    }

    const data = e.target.getAttribute("data-");
    console.log(data);

    document.querySelector(`.block-content--${data}`).classList.remove("hidden");
});
// табы
// header
const hamburger = document.querySelector(".hamburger");
const header = document.querySelector(".header")
// const knopki = document.querySelector(".knopki");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    knopki.classList.toggle("active");
    header.classList.toggle("active");
});

knopki.addEventListener("click", function(event) {
    if (event.target.classList.contains("nav__link")) {
        hamburger.classList.remove("active");
        knopki.classList.remove("active");
        header.classList.toggle("active");
    }
});
// header
//.................... график
// старый график
// // Глобальные переменные
// let canvas, ctx;
// let k = 10; // Масштаб
// let centerX, centerY;
// let canvasWidth, canvasHeight;

// // Инициализация при загрузке страницы
// function init() {
//     canvas = document.getElementById('graphCanvas');
//     ctx = canvas.getContext('2d');
            
//     // Устанавливаем размеры canvas в зависимости от окна
//     resizeCanvas();
            
//     // Обработчик изменения размера окна
//     window.addEventListener('resize', function() {
//             resizeCanvas();
//             drawGraph();
//     });
            
//      // Первоначальная отрисовка
//     drawGraph();
// }

// // Функция изменения размера canvas
// function resizeCanvas() {
//     // Получаем размеры контейнера
//     const container = document.getElementById('container1');
//     canvasWidth = container.clientWidth;
//     canvasHeight = window.innerHeight * 0.7; // 70% высоты окна
                
//     // Устанавливаем размеры canvas
//     canvas.width = canvasWidth;
//     canvas.height = canvasHeight;
                
//     // Пересчитываем центр координат
//     centerX = canvasWidth / 2;
//     centerY = canvasHeight / 2;
// }

//  // Очистка холста
// function clearCanvas() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
// }

// // Рисование точки
// function drawPoint(x, y, size = 1, color = 'black') {
//     const canvasX = centerX + x * k;
//     const canvasY = centerY - y * k;
            
//     ctx.beginPath();
//     ctx.arc(canvasX, canvasY, size, 0, Math.PI * 2);
//     ctx.fillStyle = color;
//     ctx.fill();
// }

// // Рисование осей координат
// function drawAxes() {
//     ctx.strokeStyle = 'green';
//     ctx.lineWidth = 1;
            
//     // Ось X
//     ctx.beginPath();
//     ctx.moveTo(0, centerY);
//     ctx.lineTo(canvas.width, centerY);
//     ctx.stroke();
            
//     // Ось Y
//     ctx.beginPath();
//     ctx.moveTo(centerX, 0);
//     ctx.lineTo(centerX, canvas.height);
//     ctx.stroke();
            
//     // Деления на оси X
//     for (let x = -50; x <= 50; x += 5) {
//         const px = centerX + x * k;
//         ctx.beginPath();
//         ctx.moveTo(px, centerY - 3);
//         ctx.lineTo(px, centerY + 3);
//         ctx.stroke();
//     }
            
//     // Деления на оси Y
//     for (let y = -50; y <= 50; y += 5) {
//         const py = centerY - y * k;
//         ctx.beginPath();
//         ctx.moveTo(centerX - 3, py);
//         ctx.lineTo(centerX + 3, py);
//         ctx.stroke();
//     }
            
//     // Начало координат (красная точка)
//     drawPoint(0, 0, 4, 'red');
// }

// // Вычисление значения функции
// function calculateY(x, func) {
//     try {
//         const expression = func.replace(/x/g, `(${x})`);
//         return eval(expression);
//     } catch (e) {
//         return null;
//     }
// }

// // Основная функция рисования графика
// function drawGraph() {
//     clearCanvas();
//     drawAxes();
            
//     const func = document.getElementById('functionInput').value;
            
//     // Адаптивный масштаб в зависимости от размера canvas
//     k = Math.min(canvasWidth, canvasHeight) / 20;
            
//     // Рисуем график функции
//     ctx.fillStyle = 'black';
//     const step = 0.5; // Шаг для x
            
//     // Определяем диапазон x в зависимости от масштаба
//     const xMin = -Math.floor(canvasWidth / 2 / k);
//     const xMax = Math.floor(canvasWidth / 2 / k);
            
//     for (let x = xMin; x <= xMax; x += step) {
//         const y = calculateY(x, func);
//         if (y !== null) {
//             drawPoint(x, y);
//         }
//     }
            
//     // Рисуем оси координат жирными точками
//     ctx.fillStyle = 'green';
//     const axisRange = Math.max(xMax, -xMin);
            
//     for (let x = -axisRange; x <= axisRange; x++) {
//         for (let y = -axisRange; y <= axisRange; y++) {
//             if (x === 0 || y === 0) {
//                     drawPoint(x, y, 3, 'green');
//             }
//         }
//     }
// }

// // Запускаем приложение при загрузке страницы
// window.onload = init;
// старый график
/////////////////////////////////////
// новый график
// // Инициализация Canvas
// const canvas = document.getElementById('graphCanvas');
// const ctx = canvas.getContext('2d');
// let k = 15; // Начальный масштаб
// let centerX, centerY;

// // Преобразование математических координат в координаты Canvas
// function toCanvasCoords(x, y) {
//     return {
//         x: centerX + x * k,
//         y: centerY - y * k // Инвертируем ось Y
//     };
// }

// // Очистка холста и рисование осей
// function drawAxes() {
//     ctx.strokeStyle = '#cccccc';
//     ctx.lineWidth = 1;
            
//     // Ось X
//     ctx.beginPath();
//     ctx.moveTo(0, centerY);
//     ctx.lineTo(canvas.width, centerY);
//     ctx.stroke();
            
//     // Ось Y
//     ctx.beginPath();
//     ctx.moveTo(centerX, 0);
//     ctx.lineTo(centerX, canvas.height);
//     ctx.stroke();
            
//     // Деления на осях
//     ctx.strokeStyle = '#999999';
//     const step = 1; // Шаг сетки
//     for (let x = -100; x <= 100; x += step) {
//         if (x === 0) continue;
//         const pos = toCanvasCoords(x, 0);
//         ctx.beginPath();
//         ctx.moveTo(pos.x, pos.y - 3);
//         ctx.lineTo(pos.x, pos.y + 3);
//         ctx.stroke();
//     }
//     for (let y = -100; y <= 100; y += step) {
//         if (y === 0) continue;
//         const pos = toCanvasCoords(0, y);
//         ctx.beginPath();
//         ctx.moveTo(pos.x - 3, pos.y);
//         ctx.lineTo(pos.x + 3, pos.y);
//         ctx.stroke();
//     }
            
//     // Начало координат (красная точка)
//     ctx.fillStyle = 'red';
//     ctx.beginPath();
//     ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
//     ctx.fill();
// }

// // Рисование графика функции
// function drawGraph() {
//     const func = document.getElementById('functionInput').value;
//     ctx.strokeStyle = 'blue';
//     ctx.lineWidth = 2;
//     ctx.beginPath();
            
//     const step = 0.1; // Шаг для x
//     const xMin = -canvas.width / 2 / k;
//     const xMax = canvas.width / 2 / k;
//     let firstPoint = true;
            
//     for (let x = xMin; x <= xMax; x += step) {
//         try {
//             const y = eval(func.replace(/x/g, `(${x})`));
//             if (!isNaN(y)) {
//                 const canvasCoords = toCanvasCoords(x, y);
                        
//                 if (firstPoint) {
//                     ctx.moveTo(canvasCoords.x, canvasCoords.y);
//                     firstPoint = false;
//                 } else {
//                     ctx.lineTo(canvasCoords.x, canvasCoords.y);
//                 }
//             }
//         } catch (e) {
//             // Пропускаем точки с ошибками (например, log(0))
//             firstPoint = true; // Начинаем новый сегмент
//         }
//     }
            
//     ctx.stroke();
// }

// // Основная функция инициализации
// function init() {
//     // Установка размеров Canvas
//     canvas.width = document.getElementById('container2').clientWidth;
//     canvas.height = Math.min(window.innerHeight * 0.7, 600);
//     // canvas.height = 400;
//     centerX = canvas.width / 2;
//     centerY = canvas.height / 2;
            
//     // Автоматическая подстройка масштаба
//     k = Math.min(canvas.width, canvas.height) / 20;     
//     // Очистка и рисование
//     clearCanvas();
//     drawAxes();
// }

// // Очистка холста
// function clearCanvas() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
// }

// // Обработчик кнопки
// document.getElementById('drawBtn').addEventListener('click', function(e) {
//     init();
//     drawGraph();
//     e.preventDefault();
//     // моё дополнение
// });

// // Обработчик изменения размера окна
// window.addEventListener('resize', init);

// // Инициализация при загрузке
// window.onload = function() {
//     init();
//     drawGraph(); // Автоматически рисуем стандартную функцию
// };
// новый 
// навейший график

// Сохраняем состояние графика
const graphState = {
    // func: "Math.sin(x)",
    points: [],
    needsRedraw: true
};

// Инициализация Canvas
const canvas = document.getElementById('graphCanvas');
const ctx = canvas.getContext('2d');
let k = 15;
let centerX, centerY;

// Преобразование координат
function toCanvasCoords(x, y) {
    return {
        x: centerX + x * k,
        y: centerY - y * k
    };
}

// Полная перерисовка
function fullRedraw() {
    clearCanvas();
    drawAxes();
    drawGraph();
    graphState.needsRedraw = false;
}

// Очистка холста
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Рисование осей (без изменений)
function drawAxes() {
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 1;
            
    // Ось X
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.stroke();
            
    // Ось Y
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();
            
    // Деления
    ctx.strokeStyle = '#999999';
    const step = 1;
    for (let x = -100; x <= 100; x += step) {
        if (x === 0) continue;
        const pos = toCanvasCoords(x, 0);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y - 3);
        ctx.lineTo(pos.x, pos.y + 3);
        ctx.stroke();
    }
    for (let y = -100; y <= 100; y += step) {
        if (y === 0) continue;
        const pos = toCanvasCoords(0, y);
        ctx.beginPath();
        ctx.moveTo(pos.x - 3, pos.y);
        ctx.lineTo(pos.x + 3, pos.y);
        ctx.stroke();
    }
            
    // Начало координат
    ctx.fillStyle = 'red';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
    ctx.fill();
}


// Рисование графика
function drawGraph() {
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;
    ctx.beginPath();
            
    let firstPoint = true;
    graphState.points.forEach(point => {
        const canvasCoords = toCanvasCoords(point.x, point.y);
        if (firstPoint) {
            ctx.moveTo(canvasCoords.x, canvasCoords.y);
            firstPoint = false;
        } else {
            ctx.lineTo(canvasCoords.x, canvasCoords.y);
        }
    });
            
    ctx.stroke();
}

// Вычисление точек
function calculatePoints(func) {
    const points = [];
    const step = 0.1;
    const xMin = -canvas.width / 2 / k;
    const xMax = canvas.width / 2 / k;
            
    for (let x = xMin; x <= xMax; x += step) {
        try {
            const y = eval(func.replace(/x/g, `(${x})`));
            if (!isNaN(y)) {
                points.push({ x, y });
            }
        } catch (e) {
            // Пропускаем ошибки
        }
    }
    return points;
}

// Инициализация
function init() {
    canvas.width = document.getElementById('container2').clientWidth;
    canvas.height = Math.min(window.innerHeight * 0.7, 600);
    centerX = canvas.width / 2;
    centerY = canvas.height / 2;
    k = Math.min(canvas.width, canvas.height) / 20;
            
    if (graphState.needsRedraw) {
        fullRedraw();
    }
}

// Обработчики событий
document.getElementById('drawBtn').addEventListener('click', function() {
    graphState.func = document.getElementById('functionInput').value;
    graphState.points = calculatePoints(graphState.func);
    graphState.needsRedraw = true;
    init();
});

// Оптимизация для мобильных устройств
let isScrolling = false;
window.addEventListener('scroll', () => {
    isScrolling = true;
});

// Перерисовка после скролла
setInterval(() => {
    if (isScrolling) {
        isScrolling = false;
        if (graphState.needsRedraw) {
            init();
        }
    }
}, 100);

window.addEventListener('resize', init);
window.onload = function() {
    graphState.points = calculatePoints(graphState.func);
    init();
};
// навейший график
//.................... график

//.................... кодировщик
/*
* Основная строка символов, которые мы будем кодировать.
* Это все символы, которые поддерживаются нашим кодировщиком.
* Аналогично переменной 'string' в Python-коде.
*/
const string = " ёйцукенгшщзхъфывапролджэчсмитьбюяqwertyuiopasdfghjklzxcvbnm" +
                      "ЁЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮQWERTYUIOPASDFGHJKLZXCVBNM" +
                      "№;:?/,." + '`\\"~!@#$%^&*()-_=+[|]{};:<>' + "'0123456789";

/*
* Функция для вычисления минимального количества бит, необходимых
* для кодирования всех символов строки.
* Используем Math.ceil для округления вверх и Math.log2 для логарифма по основанию 2.
*/
function calculateCodeLength() {
    return Math.ceil(Math.log2(string.length));
}

/*
* Функция для генерации всех возможных бинарных кодов заданной длины.
* В Python это делалось с помощью itertools.product, здесь мы реализуем это вручную.
*/
function generateBinaryCodes(length) {
    const codes = [];
    const total = Math.pow(2, length); // Всего возможных комбинаций
            
    for (let i = 0; i < total; i++) {
        // Преобразуем число в двоичную строку
        let binary = i.toString(2);
        // Дополняем нулями слева до нужной длины
        while (binary.length < length) {
            binary = '0' + binary;
        }
        codes.push(binary);
    }
            
    return codes;
}

// Вычисляем длину кода и генерируем все возможные коды
const lenCod = calculateCodeLength();
const codes = generateBinaryCodes(lenCod);

/*
* Функция для кодирования текста в бинарную строку.
* Принимает текст, возвращает бинарную строку.
*/
function encodeText(text) {
    let binaryString = '';
            
    // Перебираем каждый символ в тексте
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        // Находим индекс символа в нашей строке
        const index = string.indexOf(char);
                
        // Если символ не найден, выводим ошибку
        if (index === -1) {
            alert(`Ошибка: символ '${char}' не поддерживается для кодирования.`);
            return null;
        }
                
        // Добавляем соответствующий бинарный код к результату
        binaryString += codes[index];
    }
            
    return binaryString;
}

/*
* Функция для декодирования бинарной строки в текст.
* Принимает бинарную строку, возвращает текст.
*/
function decodeBinary(binaryString) {
    let text = '';
    let remainingBinary = binaryString;
            
    // Проверяем, что строка содержит только 0 и 1
    if (!/^[01]+$/.test(binaryString)) {
        alert('Ошибка: бинарная строка должна содержать только 0 и 1.');
        return null;
    }
            
    // Проверяем, что длина строки кратна длине кода
    if (binaryString.length % lenCod !== 0) {
        alert(`Ошибка: длина бинарной строки должна быть кратна ${lenCod}.`);
        return null;
    }
            
    // Разбиваем бинарную строку на части длиной lenCod
    while (remainingBinary.length > 0) {
        // Берем первые lenCod символов
        const currentCode = remainingBinary.substring(0, lenCod);
        // Находим индекс этого кода в массиве codes
        const index = codes.indexOf(currentCode);
                
        // Если код не найден, выводим ошибку
        if (index === -1) {
            alert(`Ошибка: бинарный код '${currentCode}' не найден.`);
            return null;
        }
                
        // Добавляем соответствующий символ к результату
        text += string[index];
        // Удаляем обработанную часть из строки
        remainingBinary = remainingBinary.substring(lenCod);
    }
            
    return text;
}

/*
* Обработчики событий для кнопок
* Они вызываются при нажатии соответствующих кнопок
*/

// Кнопка "Закодировать"
document.getElementById('encodeBtn').addEventListener('click', function() {
    // Получаем текст из textarea
    const inputText = document.getElementById('inputText').value;
            
    // Кодируем текст
    const encodedText = encodeText(inputText);
            
    // Если кодирование прошло успешно, выводим результат
    if (encodedText !== null) {
        document.getElementById('encodedOutput').value = encodedText;
    }
});

// Кнопка "Декодировать"
document.getElementById('decodeBtn').addEventListener('click', function() {
    // Получаем бинарный код из textarea
    const binaryInput = document.getElementById('binaryInput').value;
            
    // Декодируем бинарный код
    const decodedText = decodeBinary(binaryInput);
            
    // Если декодирование прошло успешно, выводим результат
    if (decodedText !== null) {
        document.getElementById('decodedOutput').value = decodedText;
    }
});
//.................... кодировщик
//....................code
document.getElementById('run-code').addEventListener('click', function() {
    const code = document.getElementById('code-editor').value;
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    
    // Очищаем canvas перед выполнением нового кода
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    try {
        // Заменяем 'const canvas = ...' на использование существующего canvas
        const modifiedCode = code
            .replace(/const\s+canvas\s*=\s*document\.getElementById\(['"]myCanvas['"]\);/g, '')
            .replace(/const\s+ctx\s*=\s*canvas\.getContext\(['"]2d['"]\);/g, '');
        
        // Выполняем код
        new Function('canvas', 'ctx', modifiedCode)(canvas, ctx);
    } catch (error) {
        console.error("Ошибка выполнения кода:", error);
        alert("Ошибка в коде: " + error.message);
    }
});
//....................code
// ...................звук
// Элементы DOM
const textInput = document.getElementById('textInput');
const speakBtn = document.getElementById('speakBtn');
const stopSpeakBtn = document.getElementById('stopSpeakBtn');
const recordBtn = document.getElementById('recordBtn');
const stopBtn = document.getElementById('stopBtn');
const downloadBtn = document.getElementById('downloadBtn');
const audioPlayer = document.getElementById('audioPlayer');

// Переменные для записи аудио
let mediaRecorder;
let audioChunks = [];
let audioBlob;

// 1. Озвучивание текста
speakBtn.addEventListener('click', () => {
    const text = textInput.value.trim();
    if (!text) return alert('Введите текст!');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ru-RU';
    
    // Включаем кнопку остановки при начале озвучки
    stopSpeakBtn.disabled = false;
    speakBtn.disabled = true;
    
    // Обработчик завершения озвучки
    utterance.onend = () => {
        stopSpeakBtn.disabled = true;
        speakBtn.disabled = false;
        recordBtn.disabled = false;
    };

    window.speechSynthesis.speak(utterance);
});

// 2. Остановка озвучки
stopSpeakBtn.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    stopSpeakBtn.disabled = true;
    speakBtn.disabled = false;
    recordBtn.disabled = false;
});

// 3. Начало записи аудио
recordBtn.addEventListener('click', async () => {
    audioChunks = [];
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
        audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        audioPlayer.src = audioUrl;
        downloadBtn.disabled = false;
    };

    mediaRecorder.start();
    recordBtn.disabled = true;
    stopBtn.disabled = false;
});

// 4. Остановка записи
stopBtn.addEventListener('click', () => {
    mediaRecorder.stop();
    stopBtn.disabled = true;
});

// 5. Скачивание аудио
downloadBtn.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(audioBlob);
    a.download = 'озвучка.wav';
    a.click();
});
// ...................звук
// ...................иконки
document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const createBtn = document.getElementById('createBtn');
    const iconsContainer = document.getElementById('iconsContainer');
    const createModal = document.getElementById('createModal');
    const closeBtn = document.querySelector('.close');
    const cancelBtn = document.getElementById('cancelBtn');
    const iconForm = document.getElementById('iconForm');
            
    // Загружаем иконки из localStorage при загрузке страницы
    loadIcons();
            
    // Открываем модальное окно при нажатии на кнопку "Создать"
    createBtn.addEventListener('click', function() {
        createModal.style.display = 'block';
    });
            
    // Закрываем модальное окно при нажатии на крестик
    closeBtn.addEventListener('click', function() {
        createModal.style.display = 'none';
    });
            
    // Закрываем модальное окно при нажатии на кнопку "Отмена"
    cancelBtn.addEventListener('click', function() {
        createModal.style.display = 'none';
    });
            
    // Закрываем модальное окно при клике вне его
    window.addEventListener('click', function(event) {
        if (event.target === createModal) {
            createModal.style.display = 'none';
        }
    });
            
    // Обработка отправки формы
    iconForm.addEventListener('submit', function(e) {
        e.preventDefault();
                
        const imageUrl = document.getElementById('iconImage').value;
        const linkUrl = document.getElementById('iconLink').value;
        const text = document.getElementById('iconText').value;
                
        // Создаем новую иконку
        createIcon(imageUrl, linkUrl, text);
                
        // Очищаем форму и закрываем модальное окно
        iconForm.reset();
        createModal.style.display = 'none';
    });
            
    // Функция для создания иконки
    function createIcon(imageUrl, linkUrl, text, saveToStorage = true) {
        const iconId = Date.now(); // Уникальный ID для иконки
                
        const iconElement = document.createElement('div');
        iconElement.className = 'icon';
        iconElement.dataset.id = iconId;
                
        const linkElement = document.createElement('a');
        linkElement.href = linkUrl;
        linkElement.target = '_blank';
                
        const imgElement = document.createElement('img');
        imgElement.src = imageUrl;
        imgElement.alt = text;
                
        const textElement = document.createElement('span');
        textElement.textContent = text;
                
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '×';
        deleteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            deleteIcon(iconId);
        });
                
        linkElement.appendChild(imgElement);
        iconElement.appendChild(linkElement);
        iconElement.appendChild(textElement);
        iconElement.appendChild(deleteBtn);
                
        iconsContainer.appendChild(iconElement);
                
        if (saveToStorage) {
            saveIconToStorage(iconId, imageUrl, linkUrl, text);
        }
    }
            
    // Функция для удаления иконки
    function deleteIcon(iconId) {
        const iconElement = document.querySelector(`.icon[data-id="${iconId}"]`);
        if (iconElement) {
            iconElement.remove();
            removeIconFromStorage(iconId);
        }
    }
            
    // Сохранение иконки в localStorage
    function saveIconToStorage(id, imageUrl, linkUrl, text) {
        const icons = JSON.parse(localStorage.getItem('userIcons') || '[]');
        icons.push({ id, imageUrl, linkUrl, text });
        localStorage.setItem('userIcons', JSON.stringify(icons));
    }
            
    // Удаление иконки из localStorage
    function removeIconFromStorage(id) {
        let icons = JSON.parse(localStorage.getItem('userIcons') || '[]');
        icons = icons.filter(icon => icon.id != id);
        localStorage.setItem('userIcons', JSON.stringify(icons));
    }
            
    // Загрузка иконок из localStorage
    function loadIcons() {
        const icons = JSON.parse(localStorage.getItem('userIcons') || '[]');
        icons.forEach(icon => {
            createIcon(icon.imageUrl, icon.linkUrl, icon.text, false);
        });
    }
});
// ...................иконки
