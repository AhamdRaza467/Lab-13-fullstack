const SUBJECTS = [
  'Algorithms',
  'Operating Systems',
  'Database Systems',
  'Web Engineering',
  'Computer Networks',
  'Software Design',
];

const ACTIONS = [
  'Review lecture slides',
  'Complete lab worksheet',
  'Practice past paper',
  'Summarize chapter notes',
  'Implement code exercises',
  'Revise key formulas',
];

const PRIORITIES = ['low', 'medium', 'high'];

export function generateTasks(count = 5000) {
  const baseTime = 1700000000000;
  const tasks = [];

  for (let index = 0; index < count; index += 1) {
    const subject = SUBJECTS[index % SUBJECTS.length];
    const action = ACTIONS[Math.floor(index / SUBJECTS.length) % ACTIONS.length];
    const priority = PRIORITIES[index % PRIORITIES.length];

    tasks.push({
      id: `demo-${index + 1}`,
      title: `${subject}: ${action} #${index + 1}`,
      priority,
      done: index % 4 === 0,
      createdAt: baseTime + index * 1000,
    });
  }

  return tasks;
}
