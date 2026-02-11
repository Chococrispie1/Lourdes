const ideasList = document.getElementById("ideasList");

// cargar ideas guardadas
let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

ideas.forEach(idea => {
    addIdeaToList(idea);
});

function addIdea() {
    const input = document.getElementById("ideaText");
    const text = input.value.trim();

    if (text === "") return;

    const idea = {
        text: text,
        done: false
    };

    ideas.push(idea);
    saveIdeas();
    addIdeaToList(idea);

    input.value = "";
}

function addIdeaToList(idea) {
    const li = document.createElement("li");
    li.textContent = idea.text;

    if (idea.done) {
        li.classList.add("done");
    }

    li.addEventListener("click", () => {
        idea.done = !idea.done;
        li.classList.toggle("done");
        saveIdeas();
    });

    ideasList.appendChild(li);
}

function saveIdeas() {
    localStorage.setItem("ideas", JSON.stringify(ideas));
}
