import EventEmitter from "../utils/EventEmitter";
import { addTodoRequest, getTodoRequest } from "./requests/get-todo.request";
import { TodoDomManager } from "./todo-dom-manager";


export class TodoList {
    public eventEmitter = new EventEmitter();
    private button: HTMLButtonElement | null | undefined;
    private input: HTMLInputElement | null | undefined;
    
    constructor(selector: string) {
        const todo: HTMLDivElement | null = document.querySelector(selector);
        console.log(todo);
        if(todo) {
            new TodoDomManager(this.eventEmitter, todo);

            this.button = todo?.querySelector('button');
            this.input = todo?.querySelector('input');
                
            this.init();
        } else {
            console.error('TodoList: Cannot find dom elemnt on this selector');
            throw new Error('TodoList: Cannot find dom elemnt on this selector');
        }
  
        return this;
    };

    private init () {
        this.button?.addEventListener('click', this.addTodo.bind(this));
        this.getAll();
    }

    private async getAll() {
        const todos = await getTodoRequest();

        todos.forEach((todo: any) => {
            this.eventEmitter.emit('todo:add', todo.title);
        });
    }

    private async addTodo () {
       const inputValue = this.input?.value;
        
        if(inputValue) {
            await addTodoRequest(inputValue);
            this.eventEmitter.emit('todo:add', inputValue);
        }
    }

    public update () {
        this.eventEmitter.emit('todo:update');
    }
};