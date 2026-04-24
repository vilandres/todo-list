const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn .addEventListener('click', function() {
    const task = taskInput.value;

    if (task === '') {
        alert('Write a task first!');
        return;
    } 

    const li = document. createElement('li');
    li.textContent = task;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '❌';
    deleteBtn.addEventListener('click', function() {
        taskList.removeChild(li);
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
});