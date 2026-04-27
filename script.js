const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const clearAllBtn = document.getElementById('clearAllBtn');

let tasks = loadTasks();

renderTasksAndPersist();

function loadTasks() {
  const savedTasks = localStorage.getItem('tasks');

  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  return [];
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask(taskText) {
  const trimmedText = taskText.trim();

  if (trimmedText === '') return;

  tasks.push({
    text: trimmedText,
    completed: false
  });

  renderTasksAndPersist();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasksAndPersist();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasksAndPersist();
}

function clearAllTasks() {
  tasks = [];
  renderTasksAndPersist();
}

function createTaskElement(task, index) {
  const li = document.createElement('li');
  const span = document.createElement('span');

  span.textContent = `${index + 1}. ${task.text}`;

  if (task.completed) {
    span.style.textDecoration = 'line-through';
    span.style.color = 'gray';
  }

  span.addEventListener('click', () => {
    toggleTask(index);
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';

  deleteBtn.addEventListener('click', () => {
    deleteTask(index);
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

function renderTasksAndPersist() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const taskElement = createTaskElement(task, index);
    taskList.appendChild(taskElement);
  });

  saveTasks();
}

addBtn.addEventListener('click', () => {
  addTask(taskInput.value);
  taskInput.value = '';
});

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask(taskInput.value);
    taskInput.value = '';
  }
});

clearAllBtn.addEventListener('click', () => {
  clearAllTasks();
});