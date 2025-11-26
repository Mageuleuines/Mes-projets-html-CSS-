
const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if(taskText === "") return; // Ignore si vide

    // Créer un élément li
    const li = document.createElement('li');
    li.textContent = taskText;

    // Créer bouton supprimer
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Supprimer";
    deleteBtn.classList.add('delete-btn');

    // Ajouter bouton dans li
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Effacer l’input
    taskInput.value = "";

    // Supprimer la tâche au clic
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(li);
    });
});
