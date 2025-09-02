import { Todo } from '@/src/entities/todo/lib/types';

export async function fetchTodosAction(): Promise<Todo[] | false> {
  try {
    const mockTodos: Todo[] = [
      {
        id: '1',
        title: 'Learn SA',
        description: 'SA, not Api routes',
        status: 'unfinished',
        createdAt: '21.08.2025',
      },
      {
        id: '2',
        title: 'Learn architecture',
        description: 'Compound components',
        status: 'unfinished',
        createdAt: '22.08.2025',
      },
      {
        id: '3',
        title: 'Learn FSD',
        description: 'Ask about screens',
        status: 'unfinished',
        createdAt: '22.08.2025',
      },
      {
        id: '4',
        title: 'Update types',
        description: 'Do not use FC',
        status: 'unfinished',
        createdAt: '19.08.2025',
      },
      {
        id: '5',
        title: 'Use lint',
        description: 'eslint and prettier',
        status: 'finished',
        createdAt: '11.01.2025',
      },
      {
        id: '6',
        title: 'Use styles',
        description: 'Module css is da best',
        status: 'finished',
        createdAt: '13.03.2025',
      },
      {
        id: '7',
        title: 'Upload repo',
        description: 'Send link to Vsevolod',
        status: 'unfinished',
        createdAt: '24.05.2021',
      },
    ];

    return mockTodos;
  } catch (error) {
    console.log('Ошибка запроса:', error);
    return false;
  }
}

export async function addTodoAction({
  id,
  title,
  description = '',
}: Pick<Todo, 'id' | 'title' | 'description'>): Promise<Todo | false> {
  try {
    return {
      id,
      title,
      description,
      status: 'unfinished',
      createdAt: new Date().toLocaleDateString(),
    };
  } catch (error) {
    console.log('Ошибка запроса:', error);
    return false;
  }
}
