const form = document.querySelector("#form-tarefa")
const input = document.querySelector("#input-tarefa")
const lista = document.querySelector("#lista-tarefas")

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || []

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas))
}

function mostrarTarefas() {
    lista.innerHTML = ""

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li")
        li.textContent = tarefa.titulo

        if (tarefa.concluida) {
            li.classList.add("concluida")
        }

        const btnConcluir = document.createElement("button")
        btnConcluir.textContent = "✔"
        btnConcluir.addEventListener("click", () => {
            tarefa.concluida = !tarefa.concluida
            salvarTarefas()
            mostrarTarefas()
        })

        const btnRemover = document.createElement("button")
        btnRemover.textContent = "🗑"
        btnRemover.addEventListener("click", () => {
            tarefas.splice(index, 1)
            salvarTarefas()
            mostrarTarefas()
        })

        li.appendChild(btnConcluir)
        li.appendChild(btnRemover)
        lista.appendChild(li)
    })
}

form.addEventListener("submit", (event) => {
    event.preventDefault()

    const novaTarefa = {
        titulo: input.value,
        concluida: false
    }

    tarefas.push(novaTarefa)
    salvarTarefas()
    mostrarTarefas()

    input.value = ""
});

mostrarTarefas()
