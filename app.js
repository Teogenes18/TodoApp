let tarefa = document.getElementById('new-task')
let adicionar = document.getElementById('addTask')
let TarefasFazer = document.getElementById('todo-list')
let TarefasFeitas = document.getElementById('completed-list')

adicionar.addEventListener('click', function(){
    let nomeTarefa = tarefa.value.trim()

    let item = document.createElement('li')
    let checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    let texto = document.createElement('label')
    texto.textContent = nomeTarefa

    checkbox.addEventListener('change', function(){
        if(checkbox.checked){
            let tarefafeita = document.createElement('li')
            tarefafeita.textContent = nomeTarefa

            let botaoDeletar = document.createElement('button')
            botaoDeletar.textContent = "Apagar"
            botaoDeletar.className = "delete"

            botaoDeletar.addEventListener('click', function(){
                tarefafeita.remove()
            })
            
            tarefafeita.appendChild(botaoDeletar)
            TarefasFeitas.appendChild(tarefafeita)
            item.remove()
        }
})

    item.appendChild(checkbox)
    item.appendChild(texto)
    TarefasFazer.appendChild(item)
    tarefa.value = ''
})