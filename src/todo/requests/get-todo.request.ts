const getTodoRequest = async () => {
    const response = await fetch('http://localhost:3000/todos');
    const data = await response.json();
    return data;
};

const addTodoRequest = async (todo: string) => {
    const response = await fetch('http://localhost:3000/todos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            title: todo,
        }),
    });

    const data = await response.json();
    return data;
}
export { getTodoRequest, addTodoRequest };