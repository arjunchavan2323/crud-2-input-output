import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { istd } from '../../model/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
  @Input()getstudentobj!:istd
isineditmode :boolean=false
@ViewChild('fname') fname !:ElementRef
@ViewChild('lname') lname !:ElementRef
@ViewChild('email') email !:ElementRef
@ViewChild('contact') contact !:ElementRef
@ViewChild('isactive') isactive !:ElementRef

@Output()eventaddstudent :EventEmitter<istd>=new EventEmitter<istd>()

@Output()eventupdate :EventEmitter<istd>=new EventEmitter<istd>()


  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getstudentobj'].currentValue){
      this.isineditmode=true
      this.fname.nativeElement.value=this.getstudentobj.fname,
      this.lname.nativeElement.value=this.getstudentobj.lname,
      this.email.nativeElement.value=this.getstudentobj.email,
      this.contact.nativeElement.value=this.getstudentobj.contact,
      this.isactive.nativeElement.value=this.getstudentobj.isactive

    }
  }

  ngOnInit(): void {
  }

  onaddstudent(){
 if(this.fname.nativeElement.value.length >0){
     let new_student:istd={
     fname:this.fname.nativeElement.value,
     lname:this.lname.nativeElement.value,
     email:this.email.nativeElement.value,
     contact:this.contact.nativeElement.value,
     isactive:this.isactive.nativeElement.value==='true' ?true : false,
     stdId:Date.now().toString()

    }
    this.eventaddstudent.emit(new_student)
    this.isineditmode=false
    this.fname.nativeElement.value=''
     this.lname.nativeElement.value=''
     this.email.nativeElement.value=''
     this.contact.nativeElement.value=''
    this.isactive.nativeElement.value=''
 }
  }



  onupdatebtn(){
    let update_student:istd={
      fname:this.fname.nativeElement.value,
      lname:this.lname.nativeElement.value,
      email:this.email.nativeElement.value,
      contact:this.contact.nativeElement.value,
      isactive:this.isactive.nativeElement.value==='true' ? true : false,
      stdId:this.getstudentobj.stdId
   
    }
    this.eventupdate.emit(update_student)
     this.fname.nativeElement.value=''
     this.lname.nativeElement.value=''
     this.email.nativeElement.value=''
     this.contact.nativeElement.value=''
    this.isactive.nativeElement.value=''
  }

}
