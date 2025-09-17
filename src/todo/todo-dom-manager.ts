import type EventEmitter from "../utils/EventEmitter";

export class TodoDomManager {
    private eventEmitter: EventEmitter;
    private todoElement: HTMLDivElement;
    private todoListContainer: HTMLUListElement | null;

    constructor (eventEmitter: EventEmitter, todoContainer: HTMLDivElement) {
        this.eventEmitter = eventEmitter;
        this.todoElement = todoContainer;
        this.todoListContainer = this.todoElement.querySelector('ul');
    
        this.initEmitter();
    }

    private initEmitter () {
        this.eventEmitter.on('todo:add', this.add);
    }
    
    private add = (todo: string) => {
        const newLi = document.createElement('li');
        newLi.textContent = todo;
        this.todoListContainer?.appendChild(newLi);
    }
}


