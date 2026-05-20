import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { istd } from '../../model/student';
import { itodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input()getTodos!:Array<itodo>
@Output()eventremove :EventEmitter <string>=new EventEmitter <string>()
@Output()eventedit :EventEmitter <itodo>=new EventEmitter <itodo>()

  constructor(private _matdailog :MatDialog) { }

  ngOnInit(): void {
  }
   trackBytodo(index :number, todo:itodo){
    return todo.Todoid
   }


  onremovebtn(id:string){
 
    let config=new MatDialogConfig()
         config.width='400 px'
         config.disableClose=true,
         config.data='Are You Delete Data Form Data BD'
       let matref=  this._matdailog.open(GetconformComponent, config)
       matref.afterClosed()
       .subscribe(res => {
        if(res){
  this.eventremove.emit(id)
        }
       })
  }

  oneditbtn(std:itodo){
this.eventedit.emit(std)
  }






  trackbytodo(index :number, todo :istd){
    return todo.stdId
  }

}
