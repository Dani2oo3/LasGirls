
/*
 * LASGIRLS - CALENDARIO DE ADVIENTO
 *
 * Fecha de inicio: 1 de diciembre de 2026.
 * Una nueva casilla se desbloquea cada día a las 00:00.
 *
 * Para cambiar fotos o comentarios, modifica el objeto calendarDays.
 */

const YEAR = 2026;
const MONTH = 11; // Diciembre (enero = 0)
const IMAGE_FOLDER = "imagenes";

// --------------------------------------------------
// FECHA DE PRUEBA
// --------------------------------------------------

// Cambia esta fecha para simular cualquier día y hora.
// Usa null para volver a utilizar la fecha real del ordenador.
//
// Ejemplos:
// 1 diciembre, 00:00 -> new Date(2026, 11, 1, 0, 0, 0)
// 9 diciembre, 23:59:30 -> new Date(2026, 11, 9, 23, 59, 30)
// 10 diciembre, 00:00 -> new Date(2026, 11, 10, 0, 0, 0)
// 24 diciembre, 12:00 -> new Date(2026, 11, 24, 12, 0, 0)

const TEST_DATE = null;

// --------------------------------------------------
// FOTOS Y COMENTARIOS PERSONALIZADOS
// --------------------------------------------------

const calendarDays = [
    {
        day: 1,
        images: ["foto1.jpeg"],
        title: "Un comienzo especial",
        comment: "Quería empezar este calendario con mi foto favorita, nos vemos con la siguiente foto mañana."
    },
    {
        day: 2,
        images: [],
        title: "¿Quién conoce más a Daniti?",
        comment: "",
        activity: "quiz"
    },
    {
        day: 3,
        images: ["foto3.jpeg"],
        title: "Un recuerdo para guardar",
        comment: "Hay recuerdos bonitos que merecen recordarse pero el chapan ya es mítico. ♡"
    },
    {
        day: 4,
        images: ["foto4s.jpeg", "foto4v.jpeg"],
        title: "De esos días que se recuerdan",
        comment: "Bueno bueno, fotito en el bar de la Conchi y con Vane chismeando en la biblio que buenos días."
    },
    {
        day: 5,
        images: ["foto5.jpeg"],
        title: "Una pequeña dosis de felicidad",
        comment: "Me encanta dejar el móvil un segundo y ver que os hicisteis 5 fotos."
    },
    {
        day: 6,
        images: ["foto6.jpeg"],
        title: "Momentos que valen oro",
        comment: "Oye oye no puede faltar una foto grupal no?."
    },
    {
        day: 7,
        images: ["foto7.jpeg"],
        title: "Una sonrisa más",
        comment: "como prima settimana de fotos, es la última que tenemos antes de que os fueseis a Roma ."
    },
    {
        day: 8,
        images: ["foto8s.jpeg", "foto8v.jpeg"],
        title: "Un día para recordar",
        comment: "Otra cita con vosotras aunque una en el Bernabeu y otra en la biblio chismeando más."
    },
    {
        day: 9,
        images: ["foto9.jpeg"],
        title: "El mejor viaje",
        comment: "Las girlsss en Romaaa."
    },
    {
        day: 10,
        images: ["foto10.jpeg"],
        title: "Con gente bonita",
        comment: "Teneis un grupo muy bonito y no podía faltar una foto así."
    },
    {
        day: 11,
        images: ["foto11.jpeg"],
        title: "Ponte ponte que hacemos foto espejo",
        comment: "Oye buena foto espejo eh."
    },
    {
        day: 12,
        images: ["foto12s.jpeg", "foto12v.jpeg"],
        title: "Un recuerdo por partida doble",
        comment: "La de fotones que podeis hacer en vuestros espejos y no os sacais ni 1."
    },
    {
        day: 13,
        images: [],
        title: "Wordle del día",
        comment: "",
        activity: "wordle"
    },
    {
        day: 14,
        images: ["foto14.jpeg"],
        title: "Vuelta a los 2000",
        comment: "Como inicio de la segunda semana, yo creo que fué el dia que poco a poco fuimos siendo más amigos."
    },
    {
        day: 15,
        images: ["foto15s.jpeg", "foto15v.jpeg"],
        title: "Un recuerdo muy nuestro",
        comment: "No tengo nada más que decir vaya 2 fotones."
    },
    {
        day: 16,
        images: ["foto16.jpeg"],
        title: "Pequeños grandes momentos",
        comment: "La de fotos que hacemos por no tener verguenza pero vaya fotón."
    },
    {
        day: 17,
        images: ["foto17.jpeg"],
        title: "Que nunca falten las fotos de fiesta",
        comment: "Este fué mi último dia en Roma."
    },
    {
        day: 18,
        images: ["foto18.jpeg"],
        title: "Como salis tan bien en todas",
        comment: "Si miro a mi izquierda un quesito, si miro a mi derecha otro quesito."
    },
    {
        day: 19,
        images: ["foto19.jpeg"],
        title: "Aunque no os guste, a mi si",
        comment: "Se que no os gusta nada esta foto, pero a mi si y agarraros lo que se viene estos últimos días."
    },
    {
        day: 20,
        images: [],
        title: "Sopa de letras",
        comment: "",
        activity: "wordsearch"
    },
    {
        day: 21,
        images: ["foto21s.jpeg", "foto21v.jpeg"],
        title: "Dos fotos para un gran recuerdo",
        comment: "Hoy el es último dia con 2 fotos, por eso puse mis favoritas, con Sara en Sevilla y con Vane haciendo el gilipollas una vez más."
    },
    {
        day: 22,
        images: ["foto22.jpeg"],
        title: "Ya casi estamos",
        comment: "Junto la foto del primer día, es una de mis favoritas, pero mañana vereis mi nueva foto favorita."
    },
    {
        day: 23,
        images: ["foto23.jpeg"],
        title: "Feliz Navidad ♡",
        comment: "Y casi casi llegamos al final. Espero que hayais disfrutado de cada recuerdo y que este pequeño calendario os haya sacado unas cuantas sonrisas. Gracias por todos los momentos compartidos, nos vemos mañana con el último dia. "
    },
    {
        day: 24,
        images: [],
        title: "Una carta para vosotras",
        comment: "",
        activity: "letter"
    }
];

// --------------------------------------------------
// ELEMENTOS DE LA PÁGINA
// --------------------------------------------------

const calendarElement = document.getElementById("calendar");
const calendarMessage = document.getElementById("calendar-message");

const modal = document.getElementById("modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const closeModalButton = document.getElementById("close-modal");

const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalImages = document.getElementById("modal-images");
const modalComment = document.getElementById("modal-comment");
const modalActivity = document.getElementById("modal-activity");

const previewButton = document.getElementById("preview-button");
const previewStatus = document.getElementById("preview-status");

let previewMode = false;

// --------------------------------------------------
// FECHA CENTRALIZADA
// --------------------------------------------------

function getCurrentDateTime() {
    return TEST_DATE || new Date();
}

// --------------------------------------------------
// FECHAS Y DESBLOQUEOS
// --------------------------------------------------

function getToday() {
    const now = getCurrentDateTime();

    return {
        year: now.getFullYear(),
        month: now.getMonth(),
        day: now.getDate()
    };
}

function isRealDayUnlocked(day) {
    const today = getToday();

    if (today.year > YEAR) return true;
    if (today.year < YEAR) return false;

    if (today.month > MONTH) return true;
    if (today.month < MONTH) return false;

    return today.day >= day;
}

function isDayUnlocked(day) {
    return previewMode || isRealDayUnlocked(day);
}

// --------------------------------------------------
// CREAR CALENDARIO
// --------------------------------------------------

function renderCalendar() {
    calendarElement.innerHTML = "";

    calendarDays.forEach((item) => {
        const unlocked = isDayUnlocked(item.day);

        const card = document.createElement("button");
        card.type = "button";

        card.className = "day-card";

        if (!unlocked) {
            card.classList.add("locked");
            card.disabled = true;
        } else {
            card.classList.add("available");
        }

        card.innerHTML = `
            <span class="day-icon">${unlocked ? "♡" : "🔒"}</span>
            <span class="day-number">${String(item.day).padStart(2, "0")}</span>
            <span class="day-label">${unlocked ? "Abrir recuerdo" : "Próximamente"}</span>
        `;

        card.addEventListener("click", () => {
            if (isDayUnlocked(item.day)) {
                openDay(item.day);
            }
        });

        calendarElement.appendChild(card);
    });

    updateCalendarMessage();
}

function updateCalendarMessage() {
    if (previewMode) {
        calendarMessage.textContent =
            "Estás en modo vista previa. ¡Puedes abrir todos los recuerdos!";
        return;
    }

    const today = getToday();

    if (today.year < YEAR || (today.year === YEAR && today.month < MONTH)) {
        calendarMessage.textContent =
            "Todavía no ha llegado diciembre. La primera sorpresa te espera el día 1. ♡";
        return;
    }

    if (today.year === YEAR && today.month === MONTH) {
        if (today.day < 24) {
            calendarMessage.textContent =
                `¡Ya puedes abrir hasta el día ${today.day}! Mañana habrá una nueva sorpresa.`;
        } else {
            calendarMessage.textContent =
                "¡Habeis llegado al final del calendario! Feliz Navidad. ";
        }
        return;
    }

    calendarMessage.textContent =
        "¡Todos los recuerdos del calendario están disponibles!";
}

// --------------------------------------------------
// ABRIR UN RECUERDO
// --------------------------------------------------

const easyQuestions = [
    ["¿Qué prefiero: series o películas?", "Series", "Películas", "Series"],
    ["¿Qué me gusta más: rubia o morena?", "Morena", "Rubia", "Rubia"],
    ["¿Qué prefiero: playa o piscina?", "Piscina", "Playa", "Playa"],
    ["¿Qué prefiero: vino o cerveza?", "Vino", "Cerveza", "Vino"],
    ["¿Qué prefiero jugar: pádel o tenis?", "Tenis", "Pádel", "Pádel"]
];
const hardQuestions = [
    "¿Cuál es mi serie favorita?", "¿Cuál es mi saga de películas favorita?",
    "¿Cuál es mi superhéroe favorito?", "¿Cuál es mi comida favorita?",
    "¿Qué prefiero: culos, tetas o personalidad?"
];
const hardAnswers = ["onepiece", "starwars", "spiderman", "sushi", "culos"];
const hardBonus = "culosmejorquetetasperofototetasmejorquefotoculos";
const wordSearchWords = ["veoveo", "ifeelyoubro", "ingenieras", "lasgirls", "saromola", "vane", "daniti"];

function renderQuiz() {
    modalActivity.innerHTML = `
      <form id="quiz-form" class="activity-card">
        <fieldset class="difficulty-picker"><legend>Elige la dificultad</legend>
          <label><input type="radio" name="difficulty" value="Fácil" required> Fácil</label>
          <label><input type="radio" name="difficulty" value="Difícil"> Difícil</label>
        </fieldset>
        <div id="quiz-questions"></div>
        <button class="activity-button" type="submit">Enviar respuestas</button>
        <p id="quiz-status" class="activity-status" role="status" aria-live="polite"></p>
      </form>`;
    const form = document.getElementById("quiz-form");
    const fields = document.getElementById("quiz-questions");
    const submit = form.querySelector('[type="submit"]');
    const radios = form.querySelectorAll('[name="difficulty"]');
    radios.forEach((radio) => radio.addEventListener("change", () => {
        const hard = radio.value === "Difícil";
        submit.textContent = hard ? "Ver resultados" : "Enviar respuestas";
        fields.innerHTML = (hard ? hardQuestions : easyQuestions.map(q => q[0])).map((question, i) => hard
            ? `<label class="question-field">${question}<input name="answer${i + 1}" type="text" maxlength="250" required></label>`
            : `<fieldset class="question-field"><legend>${question}</legend>${easyQuestions[i].slice(1, 3).map(option => `<label class="quiz-option"><input type="radio" name="answer${i + 1}" value="${option}" required> ${option}</label>`).join("")}</fieldset>`).join("");
        if (!hard) fields.querySelectorAll('input[type="radio"]').forEach(input => input.addEventListener("change", () => {
            fields.querySelectorAll(".quiz-option").forEach(option => option.classList.remove("correct-answer", "incorrect-answer"));
            const status = document.getElementById("quiz-status");
            status.textContent = "";
            status.className = "activity-status";
        }));
        else fields.querySelectorAll('input[type="text"]').forEach(input => input.addEventListener("input", () => {
            input.closest(".question-field").classList.remove("answer-correct", "answer-incorrect");
            input.closest(".question-field").querySelector(".answer-feedback")?.remove();
            const status = document.getElementById("quiz-status");
            status.textContent = "";
            status.className = "activity-status";
        }));
    }));
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const status = document.getElementById("quiz-status");
        const values = new FormData(form);
        const difficulty = values.get("difficulty");
        if (difficulty === "Fácil") {
            let correctCount = 0;
            easyQuestions.forEach((question, i) => {
                const selected = values.get(`answer${i + 1}`);
                const correct = selected === question[3];
                if (correct) correctCount++;
                const options = fields.querySelectorAll(`input[name="answer${i + 1}"]`);
                options.forEach(input => {
                    const label = input.closest(".quiz-option");
                    if (input.value === question[3]) label.classList.add("correct-answer");
                    if (input.checked && !correct) label.classList.add("incorrect-answer");
                });
            });
            status.className = `activity-status ${correctCount === easyQuestions.length ? "success" : ""}`;
            status.textContent = `${correctCount} de 5 respuestas correctas.`;
            return;
        }
        const normalized = hardQuestions.map((_, i) => String(values.get(`answer${i + 1}`) || "").toLocaleLowerCase("es").replace(/\s+/g, ""));
        const bonus = normalized[4] === hardBonus;
        let correctCount = 0;
        normalized.forEach((answer, i) => {
            const correct = answer === hardAnswers[i] || (i === 4 && bonus);
            if (correct) correctCount++;
            const field = fields.children[i];
            field.classList.remove("answer-correct", "answer-incorrect");
            field.querySelector(".answer-feedback")?.remove();
            field.classList.add(correct ? "answer-correct" : "answer-incorrect");
            if (!correct) {
                const feedback = document.createElement("span");
                feedback.className = "answer-feedback";
                feedback.textContent = `Respuesta correcta: ${hardAnswers[i] === "onepiece" ? "One Piece" : hardAnswers[i] === "starwars" ? "Star Wars" : hardAnswers[i] === "spiderman" ? "Spiderman" : hardAnswers[i] === "sushi" ? "Sushi" : "Culos"}`;
                field.appendChild(feedback);
            }
        });
        status.className = `activity-status ${correctCount === 5 ? "success" : ""}`;
        status.textContent = bonus
            ? `${correctCount}/5 + Bonus. ¡Tú sí que me conoces bien! ♡`
            : `${correctCount}/5 respuestas correctas.`;
    });
}

function renderWordle() {
    const target = "broskita";
    const guesses = [];
    modalActivity.innerHTML = `<section class="activity-card wordle-card"><p>Descubre la palabra de 8 letras. Tienes 6 intentos.</p><div id="wordle-board" class="wordle-board" aria-live="polite"></div><form id="wordle-form" class="wordle-entry"><label class="sr-only" for="wordle-input">Tu palabra de ocho letras</label><input id="wordle-input" type="text" maxlength="8" minlength="8" autocomplete="off" autocapitalize="none" aria-label="Escribe una palabra de ocho letras" placeholder="8 letras" required><button class="activity-button" type="submit">Probar</button></form><p id="wordle-status" class="activity-status" role="status"></p></section>`;
    const board = document.getElementById("wordle-board");
    const form = document.getElementById("wordle-form");
    const input = document.getElementById("wordle-input");
    const status = document.getElementById("wordle-status");
    const paint = () => { board.innerHTML = guesses.map(guess => {
        const remaining = [...target];
        const marks = Array(8).fill("gray");
        [...guess].forEach((letter, i) => { if (letter === target[i]) { marks[i] = "green"; remaining[i] = null; } });
        [...guess].forEach((letter, i) => { if (marks[i] !== "green") { const index = remaining.indexOf(letter); if (index >= 0) { marks[i] = "yellow"; remaining[index] = null; } } });
        return `<div class="wordle-row">${[...guess].map((letter, i) => `<span class="wordle-tile ${marks[i]}">${letter}</span>`).join("")}</div>`;
    }).join("") + Array.from({ length: 6 - guesses.length }, () => `<div class="wordle-row">${"<span class=\"wordle-tile\"></span>".repeat(8)}</div>`).join(""); };
    paint();
    form.addEventListener("submit", event => {
        event.preventDefault();
        const guess = input.value.trim().toLocaleLowerCase("es");
        if ([...guess].length !== 8) { status.textContent = "Escribe exactamente 8 letras."; status.className = "activity-status error"; return; }
        guesses.push(guess); paint(); input.value = "";
        if (guess === target) { status.textContent = "¡Lo has adivinado! ♡"; status.className = "activity-status success"; input.disabled = true; form.querySelector("button").disabled = true; }
        else if (guesses.length === 6) { status.textContent = "Se acabaron los intentos. La palabra era broskita."; status.className = "activity-status error"; input.disabled = true; form.querySelector("button").disabled = true; }
        else { status.textContent = `Intento ${guesses.length} de 6`; status.className = "activity-status"; input.focus(); }
    });
}

function makeWordSearch() {
    const size = 12;
    const grid = Array.from({ length: size }, () => Array(size).fill(""));
    const placements = [];
    for (const word of wordSearchWords) {
        let placed = false;
        for (let attempt = 0; attempt < 300 && !placed; attempt++) {
            const dr = [-1, 0, 1][Math.floor(Math.random() * 3)];
            const dc = [-1, 0, 1][Math.floor(Math.random() * 3)];
            if (!dr && !dc) continue;
            const r = Math.floor(Math.random() * size), c = Math.floor(Math.random() * size);
            const endR = r + dr * (word.length - 1), endC = c + dc * (word.length - 1);
            if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;
            if ([...word].every((letter, i) => !grid[r + dr * i][c + dc * i] || grid[r + dr * i][c + dc * i] === letter)) {
                [...word].forEach((letter, i) => { grid[r + dr * i][c + dc * i] = letter; });
                placements.push({ word, cells: [...word].map((_, i) => `${r + dr * i}-${c + dc * i}`) }); placed = true;
            }
        }
    }
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!grid[r][c]) grid[r][c] = "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)];
    return { grid, placements };
}

function renderWordSearch() {
    const { grid, placements } = makeWordSearch();
    const found = new Set();
    let start = null, selected = [];
    modalActivity.innerHTML = `<section class="activity-card wordsearch-card"><p>Mantén pulsado y arrastra en línea recta para seleccionar las palabras.</p><div id="wordsearch-grid" class="wordsearch-grid" role="grid" aria-label="Sopa de letras"></div><button id="wordsearch-help" class="activity-button secondary" type="button">Ver palabras que faltan</button><p id="wordsearch-help-text" class="wordsearch-help" aria-live="polite"></p><p id="wordsearch-status" class="activity-status success" role="status"></p></section>`;
    const board = document.getElementById("wordsearch-grid");
    const cellById = id => board.querySelector(`[data-cell="${id}"]`);
    grid.forEach((row, r) => row.forEach((letter, c) => {
        const cell = document.createElement("button"); cell.type = "button"; cell.className = "wordsearch-cell"; cell.textContent = letter;
        cell.dataset.cell = `${r}-${c}`; cell.setAttribute("role", "gridcell");
        cell.addEventListener("pointerdown", event => { event.preventDefault(); start = [r, c]; selected = [cell.dataset.cell]; cell.setPointerCapture?.(event.pointerId); updateSelection(); });
        board.appendChild(cell);
    }));
    function updateSelection() {
        board.querySelectorAll(".wordsearch-cell").forEach(cell => cell.classList.toggle("selected", selected.includes(cell.dataset.cell) && !cell.classList.contains("found")));
    }
    board.addEventListener("pointermove", event => {
        if (!start) return;
        const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest(".wordsearch-cell");
        if (!cell) return;
        const [r0, c0] = start, [r1, c1] = cell.dataset.cell.split("-").map(Number), dr = Math.sign(r1-r0), dc = Math.sign(c1-c0);
        if (r1 !== r0 && c1 !== c0 && Math.abs(r1-r0) !== Math.abs(c1-c0)) return;
        const length = Math.max(Math.abs(r1-r0), Math.abs(c1-c0)) + 1;
        selected = Array.from({ length }, (_, i) => `${r0+dr*i}-${c0+dc*i}`); updateSelection();
    });
    function finishSelection() {
        if (!start) return;
        const word = selected.map(id => cellById(id)?.textContent).join("");
        const match = placements.find(item => !found.has(item.word) && (item.cells.join("|") === selected.join("|") || [...item.cells].reverse().join("|") === selected.join("|")));
        if (match || placements.some(item => !found.has(item.word) && item.word === word)) {
            const picked = match || placements.find(item => !found.has(item.word) && item.word === word);
            found.add(picked.word); picked.cells.forEach(id => cellById(id)?.classList.add("found"));
        }
        selected = []; start = null; updateSelection();
        if (found.size === wordSearchWords.length) document.getElementById("wordsearch-status").textContent = "¡Felicidades, encontraste todas! ♡";
    }
    board.addEventListener("pointerup", finishSelection); board.addEventListener("pointercancel", finishSelection);
    document.addEventListener("pointerup", finishSelection, { once: false });
    document.getElementById("wordsearch-help").addEventListener("click", () => {
        document.getElementById("wordsearch-help-text").textContent = `Te faltan: ${wordSearchWords.filter(word => !found.has(word)).join(", ") || "ninguna"}.`;
    });
}

function renderLetter() {
    modalActivity.innerHTML = `<section class="activity-card letter-card"><article class="letter-copy"><p>Quiero empezar deseándoos una Feliz Navidad, mis chicas. Espero que os haya gustado este calendario, que he hecho con mucho cariño. Me gustaría deciros todas vuestras virtudes, pero no me cabrían en una simple carta. Sois mujeres capaces de todo si os lo proponéis y, sinceramente, os admiro.</p><p>Hay mil cosas que destacan en vosotras, pero lo que más me gusta de Vane es que, aunque al principio pueda parecer más tímida o no tan cercana, cuando la conoces como yo descubres que es muy cariñosa. Siempre encuentra un momento para darte un abrazo inesperado o tener un pequeño gesto que te alegra el día. De Saro, lo que más me gusta es su forma tan bonita de demostrar cariño a los demás. Lo hace con pequeños gestos y detalles que muestran que le importas.</p><p>Seguid así, como sois, porque, aunque no os lo diga mucho o a veces no lo demuestre, valoro cada pequeño gesto y cada detalle. Agradezco todos los días cómo sois. Sé que me ha quedado una carta muy cursi, pero ¡aprovechad, que esto no pasa siempre!</p></article></section>`;
}

function openDay(day) {
    const item = calendarDays.find((entry) => entry.day === day);

    if (!item || !isDayUnlocked(day)) return;

    modalDay.textContent = `DÍA ${String(day).padStart(2, "0")} · DICIEMBRE`;
    modalTitle.textContent = item.title;
    modalComment.textContent = item.comment || "";
    modalComment.hidden = !item.comment;
    modalActivity.innerHTML = "";
    modalActivity.hidden = !item.activity;

    modalImages.innerHTML = "";
    modalImages.classList.toggle("single-image", item.images.length === 1);

    item.images.forEach((filename) => {
        const frame = document.createElement("figure");
        frame.className = "polaroid-frame";

        const image = document.createElement("img");

        image.src = `${IMAGE_FOLDER}/${filename}`;
        image.alt = `Recuerdo del día ${day}`;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.alt = `No se ha podido cargar ${filename}`;
            frame.style.display = "none";
            console.error(`No se encuentra la imagen: ${IMAGE_FOLDER}/${filename}`);
        });

        frame.appendChild(image);
        modalImages.appendChild(frame);
    });

    if (item.activity === "quiz") renderQuiz();
    if (item.activity === "wordle") renderWordle();
    if (item.activity === "wordsearch") renderWordSearch();
    if (item.activity === "letter") renderLetter();

    modal.classList.add("visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModalButton.focus();
}

function closeModal() {
    modal.classList.remove("visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

closeModalButton.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("visible")) {
        closeModal();
    }
});

// --------------------------------------------------
// CUENTA ATRÁS
// --------------------------------------------------

function getNextUnlockDate() {
    const now = getCurrentDateTime();
    const today = getToday();

    const startDate = new Date(YEAR, MONTH, 1, 0, 0, 0);

    if (now < startDate) {
        return startDate;
    }

    if (
        today.year === YEAR &&
        today.month === MONTH &&
        today.day < 24
    ) {
        return new Date(YEAR, MONTH, today.day + 1, 0, 0, 0);
    }

    return null;
}

function updateCountdown() {
    const title = document.getElementById("countdown-title");
    const description = document.getElementById("countdown-description");

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const now = getCurrentDateTime();
    const target = getNextUnlockDate();

    if (!target) {
        title.textContent = "¡Calendario completado!";
        description.textContent = "Los 24 recuerdos ya están disponibles. ";

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const difference = Math.max(0, target.getTime() - now.getTime());

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    if (now < new Date(YEAR, MONTH, 1)) {
        title.textContent = "La primera sorpresa está esperando";
        description.textContent = "La magia empieza el 1 de diciembre.";
    } else {
        title.textContent = "La próxima sorpresa está cerca";
        description.textContent = "Una nueva casilla se abrirá a medianoche.";
    }
}

// --------------------------------------------------
// MODO VISTA PREVIA
// --------------------------------------------------

previewButton.addEventListener("click", () => {
    previewMode = !previewMode;

    previewButton.textContent = previewMode
        ? "Desactivar vista previa"
        : "Activar vista previa";

    previewStatus.textContent = previewMode
        ? "Vista previa activada: puedes probar los 24 días."
        : "Vista previa desactivada: vuelven a aplicarse las fechas reales.";

    renderCalendar();
});

// --------------------------------------------------
// INICIO
// --------------------------------------------------

renderCalendar();
updateCountdown();

// Actualiza la cuenta atrás cada segundo.
setInterval(updateCountdown, 1000);

// Actualiza los días disponibles cada minuto.
setInterval(renderCalendar, 60 * 1000);
