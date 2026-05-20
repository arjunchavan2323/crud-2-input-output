import { Component, OnInit } from '@angular/core';
import { itodo } from '../../model/todo';
import { snackbarservice } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashbord',
  templateUrl: './todo-dashbord.component.html',
  styleUrls: ['./todo-dashbord.component.scss']
})
export class TodoDashbordComponent implements OnInit {
TodoArr:Array<itodo>=[
  {
    TodoItem:'Angular',
    iscomplete:true,
    Todoid:'12'
  },
  {
    TodoItem:'Node.js',
    iscomplete:true,
    Todoid:'125'
  },
  {
    TodoItem:'Javascript',
    iscomplete:false,
    Todoid:'129'
  }
]

editobj!:itodo
  constructor(private _snackbar : snackbarservice,
    
  ) { }

  ngOnInit(): void {
  }


  onaddevent(addtodo:itodo){
    this.TodoArr.push(addtodo)
    this._snackbar.opensnackbar(`Todo Added SuccessFully ${addtodo.TodoItem}`)
  }


  onremove(todoid:string){
    let getIndex=this.TodoArr.findIndex(t => (t.Todoid===todoid))
  let remove1=  this.TodoArr.splice(getIndex, 1)
    this._snackbar.opensnackbar(`Todo Remove SuccessFully ${remove1[0].Todoid}`)

  }

  oneditbtn(edittodo:itodo){
    this.editobj=edittodo
  }


  onupdatebtn(updatetodo:itodo){
    let getIndex=this.TodoArr.findIndex(t => (t.Todoid===updatetodo.Todoid))
    this.TodoArr[getIndex]=updatetodo
    this._snackbar.opensnackbar(`Todo Update SuccessFully ${updatetodo.TodoItem}`)

  }

}
