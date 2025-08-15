//Declaração de Variaveis
const newTask = document.getElementById("add-task");
const clickTask = document.getElementById('click-task')
const delTask = document.getElementById('delete-task');
const taskInput = document.getElementById('input-camp');
//Funções
function addTask(){
let inputTask = document.createElement('li');
    inputTask.addEventListener('keypress', function (){
    document.getElementById('tasks').appendChild(inputTask)

    })
} //Esta função serve para criar e adiconar novas tasks


//Chamada das funções

newTask.addEventListener('click', addTask);
