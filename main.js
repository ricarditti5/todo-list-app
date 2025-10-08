//atribui a tasks a classe do input
const tasks = document.getElementById('taskInput');
//atribui a addTasks a classe do botão
const addTasks = document.getElementById('add-button');

//serve para verificar caso não tenha dados no input
async function verifyData(){
    const paragrafo = document.createElement('p');
    paragrafo.className('todo-list')
    try{
        if(tasks.textContent === ' '){
            paragrafo.innerHTML = 'Adicione a tua primeira tarefa';
        }
    }
    catch(error){
        console.log(`Erro na função ${error}`);
    }
    document.appendChild(paragrafo);
}

//Botão para adiconar as Tasks
addTasks.addEventListener('click',()=>{
    verifyData();
})