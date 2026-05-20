import { Component, OnInit } from '@angular/core';
import { istd } from '../../model/student';
import { snackbarservice } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-dashbord',
  templateUrl: './student-dashbord.component.html',
  styleUrls: ['./student-dashbord.component.scss']
})
export class StudentDashbordComponent implements OnInit {
  editstudentobj!:istd
studentArr:Array<istd>=[
  {
    fname:'Jhon',
    lname:'Doe',
    email:'jhondoe@gmail.com',
    contact:'967353321',
    stdId:'23',
    isactive:true
  },
  {
    fname:'Angular',
    lname:'open',
    email:'Angularopen@gmail.com',
    contact:'9673535321',
    stdId:'234',
     isactive:false
  },
  {
    fname:'Java',
    lname:'springboot',
    email:'Javamango@gmail.com',
    contact:'967353321',
    stdId:'2345',
     isactive:true
  }
]
  constructor(private _snackbar :snackbarservice) { }

  ngOnInit(): void {
  }


  ondelete(stdid:string){
    let Getindex=this.studentArr.findIndex(s => (s.stdId===stdid))

    let newremove=this.studentArr.splice(Getindex, 1)

    this._snackbar.opensnackbar(`Student Are Remove successfully ${newremove[0].stdId}`)

  }


  onaddstudent(addstudent:istd){
    this.studentArr.push(addstudent)
    this._snackbar.opensnackbar(`Student Are Added successfully ${addstudent.fname}`)
  }


  oneditbtn(addstud:istd){
    this.editstudentobj=addstud
  }

  onupdate(updatestd:istd){
    let Getindex=this.studentArr.findIndex(s => (s.stdId===updatestd.stdId))
    this.studentArr[Getindex]=updatestd
    this._snackbar.opensnackbar(`Student Are Update successfully ${updatestd.fname}`)

  }

}
