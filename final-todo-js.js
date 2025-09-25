let arrayTodo = [{name : 'watch Youtube',date : '09/17/2025'}];

        //generating html
        
        todoList();
        function todoList(){
        let todoListHTML = '';
        for(let i = 0 ;i < arrayTodo.length;i++){
            let {name,date} = arrayTodo[i];
            //  let {date} = arrayTodo[i];
            let html = `
            <div>${name}</div>
            <div>${date}</div>
                <button onclick="arrayTodo.splice(${i},1);
                todoList();
                ">Delete</button>
            `;
            todoListHTML += html;
        }
        
        document.querySelector('.js-div').innerHTML= todoListHTML;
    }

    //taking form the input box

        function addTodo(){
            let inputElement = document.querySelector('.js-todo-input');
            let dateElement =  document.querySelector('.js-todo-date');
            let date = dateElement.value;
            let name = inputElement.value;
            if(name){
            arrayTodo.push({name,date});
            inputElement.value = '';
            todoList();
            }
        } 