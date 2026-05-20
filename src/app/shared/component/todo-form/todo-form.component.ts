import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  @Input()getobjedit!:itodo
isineditmode : boolean=false
@ViewChild('TodoItem') TodoItem!:ElementRef 
@ViewChild('iscomplete') iscomplete!:ElementRef 
@Output() eventaddevent :EventEmitter<itodo>=new EventEmitter<itodo>()
@Output() eventupdate :EventEmitter<itodo>=new EventEmitter<itodo>()

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getobjedit'].currentValue){
      this.isineditmode=true
      this.TodoItem.nativeElement.value=this.getobjedit.TodoItem
      this.iscomplete.nativeElement.value=this.getobjedit.iscomplete

    }
  }

  ngOnInit(): void {
    
  }

  onaddtodo(){
   if(this.TodoItem.nativeElement.value.length >0 ){
        let new_todos:itodo={
      TodoItem:this.TodoItem.nativeElement.value,
      Todoid:Date.now().toString(),
      iscomplete:this.iscomplete.nativeElement.value==='true' ? true :false
    }
   this.eventaddevent.emit(new_todos)
   this.TodoItem.nativeElement.value=''
   
     this.iscomplete.nativeElement.value=''
  }
   }


   onupdate(){
    let update_todo:itodo={
      TodoItem:this.TodoItem.nativeElement.value,
      iscomplete:this.iscomplete.nativeElement.value,
      Todoid:this.getobjedit.Todoid

    }
    this.eventupdate.emit(update_todo)
    this.TodoItem.nativeElement.value=''
     this.iscomplete.nativeElement.value=''
     this.isineditmode=false
   }

}
