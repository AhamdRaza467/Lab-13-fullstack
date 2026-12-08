import { tasksReducer } from '../src/context/tasksReducer.js';

const before = [];

const afterAdd = tasksReducer(before, {
  type: 'add',
  task: {
    id: 1,
    title: 'Read Lab 13 notes',
    priority: 'high',
    done: false,
    createdAt: 0,
  },
});

const afterToggle = tasksReducer(afterAdd, {
  type: 'toggle',
  id: 1,
});

console.log('before:', before);
console.log('afterAdd:', afterAdd);
console.log('afterToggle:', afterToggle);
console.log('before === afterAdd:', before === afterAdd);
console.log('afterAdd === afterToggle:', afterAdd === afterToggle);
