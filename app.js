const terms = [
  {
    term: "Pagesos / Pageses",
    category: "Personatges i col·lectius",
    definition: "Representen els sollerics que varen defensar la vall.",
    example: "Els pagesos i les pageses participen en la defensa del poble."
  },
  {
    term: "Moros / Turcs",
    category: "Personatges i col·lectius",
    definition: "Pirates que intenten envair la vila dins la festa del Firó.",
    example: "Els moros arriben al port i comença la batalla."
  },
  {
    term: "Capità Angelats",
    category: "Personatges i col·lectius",
    definition: "Cap dels defensors sollerics.",
    example: "El Capità Angelats fa un discurs abans del combat."
  },
  {
    term: "Caçadors",
    category: "Personatges i col·lectius",
    definition: "Pagesos armats que encapçalen la defensa.",
    example: "Els caçadors van davant per protegir la vila."
  },
  {
    term: "Valentes Dones",
    category: "Personatges i col·lectius",
    definition: "Personatges que, segons la tradició, varen matar dos moros a casa seva.",
    example: "Les Valentes Dones són molt importants en la història del Firó."
  },
  {
    term: "Firó",
    category: "Elements i accions",
    definition: "La festa i el simulacre que recorda la batalla de Sóller.",
    example: "Al maig celebram el Firó de Sóller."
  },
  {
    term: "Saqueig",
    category: "Elements i accions",
    definition: "La invasió i el robatori que fan els pirates.",
    example: "Durant el saqueig, els moros entren a la plaça."
  },
  {
    term: "Batalla",
    category: "Elements i accions",
    definition: "Enfrontament entre els dos bàndols.",
    example: "La batalla és un dels moments més coneguts del Firó."
  },
  {
    term: "Foc / Pólvora",
    category: "Elements i accions",
    definition: "Element central del combat i del soroll festiu.",
    example: "El foc i la pólvora fan molt renou durant la festa."
  },
  {
    term: "Caragols",
    category: "Elements i accions",
    definition: "Menjar tradicional que moltes persones mengen durant aquests dies.",
    example: "Abans del Firó, hi ha gent que menja caragols."
  },
  {
    term: "Arenja o arenga",
    category: "Elements i accions",
    definition: "Discurs que fan els capitans per animar la gent.",
    example: "L'arenga del capità crida a defensar el poble."
  },
  {
    term: "A la lluita, sollerics!",
    category: "Llocs i crides",
    definition: "Crit de guerra dels pagesos per animar els sollerics a defensar la vila.",
    example: "Quan criden 'A la lluita, sollerics!', comença la mobilització."
  },
  {
    term: "Fora Vila",
    category: "Llocs i crides",
    definition: "La part de camp o d'horts fora del nucli urbà.",
    example: "Moltes escenes i records del Firó també s'expliquen des de fora vila."
  },
  {
    term: "Brusa",
    category: "Vestimenta i estris",
    definition: "Peça de roba, sovint blanca, típica de la indumentària pagesa.",
    example: "La brusa blanca forma part del vestit tradicional."
  },
  {
    term: "Espardenyes",
    category: "Vestimenta i estris",
    definition: "Calçat tradicional de tela i sola d'espart.",
    example: "Molts participants duen espardenyes."
  },
  {
    term: "Capell de palla",
    category: "Vestimenta i estris",
    definition: "Barret tradicional usat pels pagesos.",
    example: "El capell de palla protegeix del sol i identifica la indumentària pagesa."
  }
];

const categories = ["Totes", ...new Set(terms.map((item) => item.category))];

const searchInput = document.querySelector("#search");
const filtersContainer = document.querySelector("#filters");
const termCards = document.querySelector("#term-cards");
const termCardTemplate = document.querySelector("#term-card-template");
const featuredTerm = document.querySelector("#featured-term");
const featuredDefinition = document.querySelector("#featured-definition");
const speakFeaturedButton = document.querySelector("#speak-featured");

const categoryQuestion = document.querySelector("#category-question");
const categoryOptions = document.querySelector("#category-options");
const categoryFeedback = document.querySelector("#category-feedback");
const nextCategoryButton = document.querySelector("#next-category");

const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const nextQuizButton = document.querySelector("#next-quiz");

let activeFilter = "Totes";
let currentCategoryTerm = null;
let currentQuizTerm = null;

function pickRandom(items, excludeTerm = "") {
  const pool = items.filter((item) => item.term !== excludeTerm);
  return pool[Math.floor(Math.random() * pool.length)];
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ca-ES";
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function renderFilters() {
  filtersContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-button${category === activeFilter ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      activeFilter = category;
      renderFilters();
      renderCards();
    });
    filtersContainer.appendChild(button);
  });
}

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = terms.filter((item) => {
    const matchesFilter = activeFilter === "Totes" || item.category === activeFilter;
    const haystack = `${item.term} ${item.definition} ${item.example}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  termCards.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "feedback error";
    empty.textContent = "No hem trobat cap paraula amb aquest filtre o aquesta cerca.";
    termCards.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const fragment = termCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".term-card");
    const tag = fragment.querySelector(".tag");
    const title = fragment.querySelector(".term-title");
    const definition = fragment.querySelector(".term-definition");
    const example = fragment.querySelector(".term-example");
    const speakButton = fragment.querySelector(".icon-button");

    tag.textContent = item.category;
    title.textContent = item.term;
    definition.textContent = item.definition;
    example.textContent = `Exemple: ${item.example}`;
    speakButton.addEventListener("click", () => speak(item.term));

    card.dataset.category = item.category;
    termCards.appendChild(fragment);
  });
}

function setFeaturedWord() {
  const item = pickRandom(terms);
  featuredTerm.textContent = item.term;
  featuredDefinition.textContent = item.definition;
  speakFeaturedButton.onclick = () => speak(item.term);
}

function setCategoryExercise() {
  currentCategoryTerm = pickRandom(terms);
  categoryQuestion.textContent = `On classificaries la paraula "${currentCategoryTerm.term}"?`;
  categoryFeedback.textContent = "";
  categoryFeedback.className = "feedback";
  categoryOptions.innerHTML = "";

  categories
    .filter((category) => category !== "Totes")
    .forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      button.textContent = category;
      button.addEventListener("click", () => {
        const isCorrect = category === currentCategoryTerm.category;
        button.classList.add(isCorrect ? "correct" : "wrong");
        categoryFeedback.textContent = isCorrect
          ? "Molt bé! Aquesta és la categoria correcta."
          : `Encara no. La resposta correcta és "${currentCategoryTerm.category}".`;
        categoryFeedback.className = `feedback ${isCorrect ? "ok" : "error"}`;
        [...categoryOptions.querySelectorAll("button")].forEach((choice) => {
          choice.disabled = true;
          if (choice.textContent === currentCategoryTerm.category) {
            choice.classList.add("correct");
          }
        });
      });
      categoryOptions.appendChild(button);
    });
}

function setQuizExercise() {
  currentQuizTerm = pickRandom(terms);
  const wrongOptions = shuffle(
    terms
      .filter((item) => item.term !== currentQuizTerm.term)
      .slice(0, 12)
      .map((item) => item.definition)
  ).slice(0, 2);

  const answers = shuffle([currentQuizTerm.definition, ...wrongOptions]);

  quizQuestion.textContent = `Quina definició correspon a "${currentQuizTerm.term}"?`;
  quizFeedback.textContent = "";
  quizFeedback.className = "feedback";
  quizOptions.innerHTML = "";

  answers.forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = answer;
    button.addEventListener("click", () => {
      const isCorrect = answer === currentQuizTerm.definition;
      quizFeedback.textContent = isCorrect
        ? "Correcte! Ho has encertat."
        : "No és aquesta. Mira la resposta marcada en verd.";
      quizFeedback.className = `feedback ${isCorrect ? "ok" : "error"}`;
      [...quizOptions.querySelectorAll("button")].forEach((choice) => {
        choice.disabled = true;
        if (choice.textContent === currentQuizTerm.definition) {
          choice.classList.add("correct");
        } else if (choice === button && !isCorrect) {
          choice.classList.add("wrong");
        }
      });
    });
    quizOptions.appendChild(button);
  });
}

searchInput.addEventListener("input", renderCards);
nextCategoryButton.addEventListener("click", setCategoryExercise);
nextQuizButton.addEventListener("click", setQuizExercise);

renderFilters();
renderCards();
setFeaturedWord();
setCategoryExercise();
setQuizExercise();
