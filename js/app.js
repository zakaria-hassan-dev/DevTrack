const milestones = [
  { id: 'html', title: 'Build an HTML website' },
  { id: 'git', title: 'Learn Git and GitHub' },
  { id: 'css', title: 'Style a responsive page' },
  { id: 'js', title: 'Create an interactive feature' },
  { id: 'backend', title: 'Build a basic API' },
  { id: 'portfolio', title: 'Publish a portfolio project' }
];
const storageKey = 'devtrack-progress-v1';
let completed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) completed = new Set(saved.filter(id => milestones.some(task => task.id === id)));
} catch (error) { /* The checklist still works for this page session. */ }
const taskList = document.querySelector('#tasks');
function updateProgress() {
  document.querySelector('#total').textContent = milestones.length;
  document.querySelector('#completed').textContent = completed.size;
  document.querySelector('#percentage').textContent = Math.round(completed.size / milestones.length * 100) + '%';
  const progress = document.querySelector('#progress');
  progress.max = milestones.length;
  progress.value = completed.size;
  try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch (error) { /* Storage may be disabled. */ }
}
function renderTasks() {
  taskList.replaceChildren();
  milestones.forEach(task => {
    const label = document.createElement('label');
    label.className = 'task';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed.has(task.id);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) completed.add(task.id);
      else completed.delete(task.id);
      updateProgress();
    });
    const title = document.createElement('span');
    title.textContent = task.title;
    label.append(checkbox, title);
    taskList.append(label);
  });
  updateProgress();
}
document.querySelector('#reset').addEventListener('click', () => { completed.clear(); renderTasks(); });
renderTasks();
//# sourceMappingURL=app.js.map