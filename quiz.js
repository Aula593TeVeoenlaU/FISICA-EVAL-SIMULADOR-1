// ==========================
// SIMULADOR DE INGRESO - FÍSICA
// ==========================

// ===== CONFIGURACIÓN FORMSUBMIT =====
const FORM_SUBMIT_EMAIL = "sebastianneto84@gmail.com";
const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORM_SUBMIT_EMAIL}`;

// ===== PREGUNTAS DE FÍSICA =====
const questions = [
    { 
        id: 1, 
        block: 'FÍSICA', 
        text: 'La velocidad de propagación de una onda en una cuerda tensa está dada por la ecuación \\( v = F^x \\mu^y \\), donde \\(v\\) es la velocidad \\((LT^{-1})\\), \\(F\\) es la fuerza de tensión \\((MLT^{-2})\\) y \\(\\mu\\) es la densidad lineal de masa \\((ML^{-1})\\). ¿Cuáles deben ser los valores de \\(x\\) e \\(y\\) para que la ecuación sea dimensionalmente correcta?', 
        options: ['a) x = 1/2 ; y = 1/2', 'b) x = 1/2 ; y = -1/2', 'c) x = -1/2 ; y = 1/2', 'd) x = 1 ; y= -1'], 
        answer: 'b' 
    },
    { 
        id: 2, 
        block: 'FÍSICA', 
        text: 'La luz viaja en el vacío a una velocidad aproximada de \\( 3 \\times 10^8 \\text{ m/s} \\). Un pulso de láser tarda apenas 20 nanosegundos (ns) en atravesar un componente electrónico. ¿Qué distancia, expresada en centímetros (cm), recorrió el pulso de láser?', 
        options: ['a) \\( 6 \\times 10^1 \\text{ cm} \\)', 'b) \\( 6 \\times 10^{-1} \\text{ cm} \\)', 'c) \\( 6 \\times 10^2 \\text{ cm} \\)', 'd) \\( 6 \\times 10^0 \\text{ cm} \\)'], 
        answer: 'c' 
    },
    { 
        id: 3, 
        block: 'FÍSICA', 
        text: 'Para que el vector \\( \\vec{P} = 2\\vec{i} + k\\vec{j} \\) sea perpendicular al vector \\( \\vec{Q} = 4\\vec{i} - 2\\vec{j} \\), el valor de la constante \\(k\\) debe ser:', 
        options: ['a) 4', 'b) -4', 'c) 2', 'd) 0'], 
        answer: 'a' 
    },
    { 
        id: 4, 
        block: 'FÍSICA', 
        text: 'Lea el siguiente enunciado y seleccione la opción correcta: ¿cuál es el vector unitario de \\( \\vec{v} = (0, -5, 1) \\)?', 
        options: [
            'a) \\( (0, \\frac{-5\\sqrt{26}}{26}, \\frac{\\sqrt{26}}{26}) \\)', 
            'b) \\( (0, \\frac{-\\sqrt{26}}{26}, \\frac{\\sqrt{26}}{26}) \\)', 
            'c) \\( (0, \\frac{-6}{6}, \\frac{6}{6}) \\)', 
            'd) \\( (0, \\frac{-5}{26}, \\frac{-6}{26}) \\)'
        ], 
        answer: 'a' 
    },
    { 
        id: 5, 
        block: 'FÍSICA', 
        text: 'Dos móviles, A y B, se mueven en una misma trayectoria rectilínea con velocidades constantes de 20 m/s y 30 m/s respectivamente, en sentidos opuestos. Si inicialmente están separados por una distancia de 500 metros, ¿en cuánto tiempo se encuentran?', 
        options: ['a) 25 segundos', 'b) 50 segundos', 'c) 100 segundos', 'd) 10 segundos'], 
        answer: 'd' 
    },
    { 
        id: 6, 
        block: 'FÍSICA', 
        text: 'Se analiza el movimiento de cuatro partículas a través de sus gráficas de velocidad (v) vs. tiempo (t). ¿Cuál de las gráficas representa un Movimiento Variado, pero NO un MRUV?', 
        options: [
            'a) Una línea recta horizontal con \\(\\ v \\neq 0 \\).', 
            'b) Una línea recta inclinada que pasa por el origen.', 
            'c) Una curva parabólica que se abre hacia arriba.', 
            'd) Una línea recta inclinada con pendiente negativa.'
        ], 
        answer: 'c' 
    },
    { 
        id: 7, 
        block: 'FÍSICA', 
        text: 'Un objeto es disparado verticalmente hacia arriba. En el instante en que alcanza su altura máxima, ¿cuál es el valor de su velocidad y de su aceleración?', 
        options: [
            'a) Velocidad = 0 m/s | Aceleración = \\( 10 \\text{ m/s}^2 \\)', 
            'b) Velocidad = 0 m/s | Aceleración = 0 \\( \\text{ m/s}^2 \\)', 
            'c) Velocidad = 10 m/s | Aceleración = \\( 10 \\text{ m/s}^2 \\)', 
            'd) Velocidad máxima | Aceleración = 0 \\( \\text{ m/s}^2 \\)'
        ], 
        answer: 'a' 
    },
    { 
        id: 8, 
        block: 'FÍSICA', 
        text: 'Un proyectil es lanzado con una velocidad inicial \\( v_0 \\) y un ángulo de inclinación \\( \\theta \\) respecto a la horizontal. En el punto más alto de su trayectoria, es correcto afirmar que:', 
        options: [
            'a) La velocidad total del proyectil es cero.', 
            'b) La aceleración del proyectil es cero.', 
            'c) La componente vertical de la velocidad \\(\\ (v_y) \\ \\) es cero, pero la horizontal \\(\\ (v_x) \\ \\) persiste.', 
            'd) La componente horizontal de la velocidad \\(\\ (v_x) \\ \\) es cero, pero la vertical \\(\\ (v_y) \\ \\) persiste.'
        ], 
        answer: 'c' 
    },
    { 
        id: 9, 
        block: 'FÍSICA', 
        text: 'Dos esferas de metal idénticas se encuentran a la misma altura. La esfera A se deja caer libremente, mientras que la esfera B es lanzada horizontalmente con gran velocidad al mismo tiempo. ¿Cuál llegará primero al suelo?', 
        options: [
            'a) La esfera A, porque recorre una distancia menor.', 
            'b) La esfera B, porque su velocidad inicial es mayor.', 
            'c) Depende de qué tan fuerte se lance la esfera B.', 
            'd) Ambas llegan al mismo tiempo.'
        ], 
        answer: 'd' 
    },
    { 
        id: 10, 
        block: 'FÍSICA', 
        text: 'Un motor de una licuadora parte de una velocidad angular inicial de 2 rad/s y acelera de forma constante hasta alcanzar una velocidad de 8 rad/s. Si durante este proceso el motor giró un ángulo total de 25 rad, ¿cuánto tiempo tardó en realizar este cambio de velocidad?', 
        options: ['a) 2,5 s', 'b) 5 s', 'c) 4 s', 'd) 10 s'], 
        answer: 'b' 
    },
    { 
        id: 11, 
        block: 'FÍSICA', 
        text: 'Si sobre un objeto actúa una fuerza neta menor que el peso, se puede concluir que:', 
        options: [
            'a) Está acelerado.', 
            'b) Se encuentra en reposo.', 
            'c) Viaja a velocidad constante.', 
            'd) Solo se puede decir que su trayectoria es una recta.'
        ], 
        answer: 'a' 
    },
    { 
        id: 12, 
        block: 'FÍSICA', 
        text: 'Se tiene un objeto de masa \\(m\\) localizado en un plano inclinado con fricción despreciable. La fuerza normal que el plano ejerce sobre el objeto, respecto al peso del objeto es:', 
        options: ['a) Igual', 'b) Mayor', 'c) Menor', 'd) No hay presencia de fuerza normal'], 
        answer: 'c' 
    },
    { 
        id: 13, 
        block: 'FÍSICA', 
        text: 'Un pasajero de 60 kg viaja en un auto que toma una curva de 40 m de radio a una rapidez constante de 20 m/s. ¿Qué magnitud de "fuerza centrífuga" siente el pasajero empujándolo hacia la puerta?', 
        options: ['a) 300 N', 'b) 600 N', 'c) 1200 N', 'd) 200 N'], 
        answer: 'b' 
    },
    { 
        id: 14, 
        block: 'FÍSICA', 
        text: 'Un resorte de constante elástica \\( k = 150 \\text{ N/m} \\) se encuentra en su posición de equilibrio. Un estudiante de ingeniería aplica una fuerza externa para estirarlo una distancia de 12 cm. ¿Cuál es la magnitud de la fuerza restauradora que ejerce el resorte en ese punto?', 
        options: ['a) 1,8 N', 'b) 12,5 N', 'c) 150,0 N', 'd) 18,0 N'], 
        answer: 'd' 
    },
    { 
        id: 15, 
        block: 'FÍSICA', 
        text: '¿Cuál es la condición indispensable para poder aplicar el Teorema de Lamy en un sistema de fuerzas?', 
        options: [
            'a) Que las fuerzas sean paralelas entre sí.', 
            'b) Que el sistema esté en movimiento acelerado.', 
            'c) Que actúen exactamente tres fuerzas concurrentes en equilibrio.', 
            'd) Que las fuerzas actúen en diferentes planos espaciales.'
        ], 
        answer: 'c' 
    },
    { 
        id: 16, 
        block: 'FÍSICA', 
        text: 'Para que un cuerpo rígido se considere en equilibrio total, ¿cuáles de las siguientes condiciones deben cumplirse simultáneamente?', 
        options: [
            'a) Que la suma de fuerzas sea cero \\( (\\sum \\vec{F}=0) \\).', 
            'b) Que la suma de momentos o torques sea cero \\( (\\sum \\vec{\\tau}=0) \\).', 
            'c) Que el cuerpo esté en reposo absoluto únicamente.', 
            'd) Tanto la condición a como la condición b.'
        ], 
        answer: 'd' 
    },
    { 
        id: 17, 
        block: 'FÍSICA', 
        text: 'Dos cargas puntuales \\(q_1\\) y \\(q_2\\) separadas por una distancia \\(r\\) experimentan una fuerza eléctrica de atracción de 36 N. Si la distancia entre las cargas se triplica \\((3r)\\), ¿cuál será la nueva magnitud de la fuerza eléctrica entre ellas?', 
        options: ['a) 12 N', 'b) 108 N', 'c) 4 N', 'd) 9 N'], 
        answer: 'c' 
    },
    { 
        id: 18, 
        block: 'FÍSICA', 
        text: 'Dos cargas positivas, \\( Q_1 = 4 \\text{ } \\mu C \\) y \\( Q_2 = 1 \\text{ } \\mu C \\), están fijas y separadas por una distancia de 30 cm. Si se coloca una tercera carga "testigo" en la línea que las une de tal manera que la fuerza neta sobre ella sea cero, ¿a qué distancia de \\( Q_1 \\) debe colocarse?', 
        options: ['a) 20 cm', 'b) 10 cm', 'c) 15 cm', 'd) 25 cm'], 
        answer: 'a' 
    },
    { 
        id: 19, 
        block: 'FÍSICA', 
        text: 'Una partícula con carga positiva \\(q\\) ingresa perpendicularmente a un campo magnético uniforme \\(B\\) con una velocidad \\(v\\). Si se duplica la velocidad de la partícula y se triplica la intensidad del campo magnético, la fuerza magnética sobre la partícula:', 
        options: [
            'a) Se mantiene igual.', 
            'b) Aumenta 6 veces.', 
            'c) Aumenta 5 veces.', 
            'd) Disminuye a la mitad.'
        ], 
        answer: 'b' 
    },
    { 
        id: 20, 
        block: 'FÍSICA', 
        text: 'Se emite una señal sonora de alta frecuencia que viaja a través de tres materiales distintos: acero, agua y aire. Si comparamos las velocidades del sonido en estos medios \\( (v_{aire} , v_{agua} , v_{acero} )\\), ¿cuál es la relación correcta', 
        options: [
            'a) \\( v_{aire} > v_{agua} > v_{acero} \\)', 
            'b) \\( v_{acero} > v_{agua} > v_{aire} \\)', 
            'c) \\( v_{agua} > v_{aire} > v_{acero} \\)', 
            'd) Todas las velocidades son iguales.'
        ], 
        answer: 'b' 
    }
];

// Variables globales
let currentQuestionIndex = 0;
let timerInterval;
const totalTime = 24 * 60; // 24 minutos
let timeRemaining = totalTime;
let userAnswers = {};
let flaggedQuestions = new Set();
let isQuizSubmitted = false;
let isQuizActive = false;
let emailAlreadySent = false;

// ==========================
// UTILIDADES
// ==========================
function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html || "";
    return (div.textContent || div.innerText || "").trim();
}

function getOptionText(question, optionLetter) {
    if (!optionLetter) return "Sin respuesta";
    const index = optionLetter.charCodeAt(0) - 97;
    return question.options[index] || "Opción no encontrada";
}

function getResultsData() {
    let correctAnswers = 0;

    questions.forEach(q => {
        if (userAnswers[q.id] === q.answer) {
            correctAnswers++;
        }
    });

    const baseScore = 425;
    const variableScore = 575;
    const pointsPerAnswer = variableScore / questions.length;
    const finalScore = Math.round(baseScore + (correctAnswers * pointsPerAnswer));

    return {
        correctAnswers,
        totalQuestions: questions.length,
        percentage: ((correctAnswers / questions.length) * 100).toFixed(1),
        finalScore
    };
}

function buildEmailReport() {
    const email = window.currentUser ? window.currentUser.email : "usuario_desconocido";
    const results = getResultsData();

    const lines = [];
    lines.push("RESULTADOS DEL SIMULADOR DE FÍSICA");
    lines.push("==================================");
    lines.push(`Usuario: ${email}`);
    lines.push(`Fecha: ${new Date().toLocaleString("es-EC")}`);
    lines.push(`Aciertos: ${results.correctAnswers} / ${results.totalQuestions}`);
    lines.push(`Porcentaje: ${results.percentage}%`);
    lines.push(`Puntuación final: ${results.finalScore} / 1000`);
    lines.push(" ");

    questions.forEach(q => {
        const selectedLetter = userAnswers[q.id] ? userAnswers[q.id].toUpperCase() : "Sin respuesta";
        const selectedText = getOptionText(q, userAnswers[q.id]);
        const correctLetter = q.answer.toUpperCase();
        const correctText = getOptionText(q, q.answer);
        const isCorrect = userAnswers[q.id] === q.answer ? "SÍ" : "NO";

        lines.push(`Pregunta ${q.id} - ${q.block}`);
        lines.push(`Enunciado: ${stripHtml(q.text)}`);
        lines.push(`Marcó: ${selectedLetter} -> ${selectedText}`);
        lines.push(`Correcta: ${correctLetter} -> ${correctText}`);
        lines.push(`¿Acertó?: ${isCorrect}`);
        lines.push("----------------------------------");
    });

    return {
        subject: `Resultado Simulador Física - ${email} - ${results.finalScore}/1000`,
        message: lines.join("\n")
    };
}

async function sendResultsByEmail() {
    if (emailAlreadySent) return true;

    const currentEmail = window.currentUser ? window.currentUser.email : "usuario_desconocido";
    const report = buildEmailReport();

    const payload = {
        name: "Simulador de Física",
        email: currentEmail,
        _replyto: currentEmail,
        _subject: report.subject,
        _captcha: "false",
        _template: "table",
        mensaje: report.message
    };

    try {
        const response = await fetch(FORM_SUBMIT_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            console.error("FormSubmit respondió con error:", data);
            return false;
        }

        emailAlreadySent = true;
        console.log("Correo enviado correctamente con FormSubmit:", data);
        return true;
    } catch (error) {
        console.error("Error enviando correo con FormSubmit:", error);
        return false;
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const timerEl = document.getElementById('timer');
    if (timerEl) {
        timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// ==========================
// FLUJO DEL QUIZ
// ==========================
function startQuiz() {
    const email = window.currentUser ? window.currentUser.email : null;
    if (!email) {
        alert("Error: No se ha podido identificar al usuario. Por favor, inicie sesión de nuevo.");
        return;
    }

    const isAdmin = email === "sebastian.neto@593teveoenlau.ec";
    let attempts = localStorage.getItem(`attempts_fisica_${email}`) || 0;
    
    if (!isAdmin && attempts >= 2) {
        alert("Ya alcanzaste el límite de 2 intentos para Física. Se cerrará tu sesión.");
        logoutAndReload();
        return;
    }

    if (window.currentUser && !isAdmin) {
        let attemptsCount = localStorage.getItem(`attempts_fisica_${window.currentUser.email}`) || 0;
        attemptsCount = parseInt(attemptsCount) + 1;
        localStorage.setItem(`attempts_fisica_${window.currentUser.email}`, attemptsCount);
    }

    isQuizActive = true;
    currentQuestionIndex = 0;
    timeRemaining = totalTime;
    userAnswers = {};
    flaggedQuestions.clear();
    isQuizSubmitted = false;
    emailAlreadySent = false;

    document.getElementById('intro-page-container').style.display = 'none';
    document.getElementById('quiz-page').style.display = 'flex';

    renderQuiz();
    updateTimerDisplay();
    startTimer();
    saveProgress();
}

function renderQuiz() {
    renderNavigation();
    renderQuestion(currentQuestionIndex);

    if (window.MathJax) {
        window.MathJax.typeset();
    }
}

function renderNavigation() {
    const navContainer = document.getElementById('physics-nav-buttons');
    if (!navContainer) {
        console.error("Error: No se encontró el div 'physics-nav-buttons'.");
        return;
    }
    navContainer.innerHTML = '';

    questions.forEach((q, index) => {
        const button = document.createElement('button');
        button.textContent = q.id;
        button.onclick = () => {
            renderQuestion(index);
            saveProgress();
        };
        
        if (userAnswers[q.id]) button.classList.add('answered');
        if (flaggedQuestions.has(q.id)) button.classList.add('flagged');
        if (index === currentQuestionIndex) button.classList.add('active');
        
        navContainer.appendChild(button);
    });
}

function renderQuestion(index) {
    currentQuestionIndex = index;
    const container = document.getElementById('question-container');
    container.innerHTML = '';
    const q = questions[index];

    document.getElementById('section-title').textContent = q.block;

    const questionDiv = document.createElement('div');
    questionDiv.className = 'question active';

    let html = `<h3>Pregunta ${q.id}.</h3><p>${q.text}</p>`;

    if (q.image) {
        const style = q.imageStyle || '';
        html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
    }

    if (q.textAfterImage) {
        html += `<p>${q.textAfterImage}</p>`;
    }
    
    html += '<div class="options">';

    q.options.forEach((option, i) => {
        const optionValue = String.fromCharCode(97 + i);
        const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
        html += `
            <label>
                <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                ${option}
            </label>
        `;
    });

    html += '</div>';
    
    questionDiv.innerHTML = html;
    container.appendChild(questionDiv);
    
    if (window.MathJax) {
        window.MathJax.typesetPromise([questionDiv]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }

    updateNavigationButtons();
}

function handleOptionClick(questionId, element) {
    userAnswers[questionId] = element.value;
    saveProgress();
    renderNavigation();
}

function updateNavigationButtons() {
    document.getElementById('next-btn').style.display = currentQuestionIndex === questions.length - 1 ? 'none' : 'block';
    document.getElementById('prev-btn').style.display = currentQuestionIndex === 0 ? 'none' : 'block';

    const flagBtn = document.getElementById('flag-btn');
    if (flaggedQuestions.has(questions[currentQuestionIndex].id)) {
        flagBtn.style.backgroundColor = '#ffc107';
    } else {
        flagBtn.style.backgroundColor = '#6c757d';
    }

    renderNavigation();
}

function toggleFlaggedQuestion() {
    const currentId = questions[currentQuestionIndex].id;

    if (flaggedQuestions.has(currentId)) {
        flaggedQuestions.delete(currentId);
    } else {
        flaggedQuestions.add(currentId);
    }

    saveProgress();
    updateNavigationButtons();
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        renderQuestion(currentQuestionIndex + 1);
        saveProgress();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        renderQuestion(currentQuestionIndex - 1);
        saveProgress();
    }
}

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
            return;
        }

        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining % 5 === 0) {
            saveProgress();
        }
    }, 1000);
}

async function submitQuiz() {
    if (isQuizSubmitted) return;

    clearInterval(timerInterval);
    isQuizSubmitted = true;
    isQuizActive = false;
    localStorage.removeItem("quizStateFisica");

    const sent = await sendResultsByEmail();

    document.getElementById('quiz-page').style.display = 'none';
    document.getElementById('results-page').style.display = 'flex';
    displayResultsPage();

    if (!sent) {
        alert("El examen se envió a resultados, pero el correo no pudo mandarse automáticamente. Revisa la activación de FormSubmit o vuelve a probar.");
    }
}

function calculateResults() {
    return getResultsData();
}

function displayResultsPage() {
    const existingAdjustedScore = document.querySelector('.adjusted-score-display');
    if (existingAdjustedScore) {
        existingAdjustedScore.remove();
    }

    const results = calculateResults();
    const resultsScoreEl = document.querySelector('.results-score');
    resultsScoreEl.textContent = `Aciertos: ${results.correctAnswers} / ${results.totalQuestions} (${results.percentage}%)`;

    const adjustedScoreEl = document.createElement('p');
    adjustedScoreEl.className = 'results-score adjusted-score-display';
    adjustedScoreEl.style.marginTop = '15px';
    adjustedScoreEl.style.fontSize = '2.8em';
    adjustedScoreEl.innerHTML = `Puntuación Final: <strong style="color: var(--accent-color);">${results.finalScore} / 1000</strong>`;
    resultsScoreEl.parentNode.insertBefore(adjustedScoreEl, resultsScoreEl.nextSibling);
    
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = '';
    
    questions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        const isCorrect = userAnswer === q.answer;
        const block = document.createElement('div');
        block.className = 'results-question-block';
        
        let html = `<h4>Pregunta ${q.id}. ${q.block}</h4><p>${q.text}</p>`;
        
        if (q.image) {
            const style = q.imageStyle || '';
            html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
        }

        html += '<div class="options">';
        q.options.forEach((option, i) => {
            const optionValue = String.fromCharCode(97 + i);
            const isSelected = userAnswer === optionValue;
            const isTheCorrectAnswer = q.answer === optionValue;
            let labelClass = '';

            if (isSelected && isCorrect) labelClass = 'correct';
            else if (isSelected && !isCorrect) labelClass = 'incorrect';
            else if (isTheCorrectAnswer) labelClass = 'correct';

            html += `
                <label class="${labelClass}">
                    <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                    ${option}
                </label>`;
        });
        html += '</div>';

        if (!isCorrect) {
            html += `<p style="color: red; margin-top: 10px;">Tu respuesta: ${userAnswer ? userAnswer.toUpperCase() : 'Ninguna'}. Respuesta correcta: <strong>${q.answer.toUpperCase()}</strong></p>`;
        } else {
            html += `<p style="color: green; margin-top: 10px;">¡Respuesta correcta!</p>`;
        }

        block.innerHTML = html;
        resultsContent.appendChild(block);
    });

    if (window.MathJax) {
        window.MathJax.typesetPromise([resultsContent]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }
}

function saveProgress() {
    if (!isQuizActive || isQuizSubmitted) return;

    const state = {
        currentQuestionIndex,
        userAnswers,
        timeRemaining,
        flaggedQuestions: Array.from(flaggedQuestions)
    };

    localStorage.setItem("quizStateFisica", JSON.stringify(state));
}

function restoreProgress() {
    const savedState = localStorage.getItem("quizStateFisica");
    if (savedState) {
        const saved = JSON.parse(savedState);

        isQuizActive = true;
        isQuizSubmitted = false;
        emailAlreadySent = false;

        document.getElementById('intro-page-container').style.display = 'none';
        document.getElementById('quiz-page').style.display = 'flex';

        currentQuestionIndex = saved.currentQuestionIndex || 0;
        userAnswers = saved.userAnswers || {};
        timeRemaining = saved.timeRemaining || totalTime;
        flaggedQuestions = new Set(saved.flaggedQuestions || []);

        renderQuiz();
        updateTimerDisplay();
        startTimer();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    auth.onAuthStateChanged(user => {
        if (user) {
            window.currentUser = user;
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('app-container').style.display = 'block';

            if (localStorage.getItem("quizStateFisica")) {
                restoreProgress();
            } else {
                document.getElementById('intro-page-container').style.display = 'flex';
                document.getElementById('quiz-page').style.display = 'none';
                document.getElementById('results-page').style.display = 'none';
                timeRemaining = totalTime;
                updateTimerDisplay();
            }
        } else {
            window.currentUser = null;
            document.getElementById('login-page').style.display = 'flex';
            document.getElementById('app-container').style.display = 'none';
        }
    });
});

window.addEventListener("beforeunload", (e) => {
    if (isQuizActive && !isQuizSubmitted) {
        const confirmationMessage = '¡Atención! Si cierras o recargas la pestaña, tu intento se enviará automáticamente. ¿Estás seguro?';
        e.returnValue = confirmationMessage;
        return confirmationMessage;
    }
});

window.addEventListener("pagehide", () => {
    if (isQuizActive && !isQuizSubmitted) {
        saveProgress();
    }
});