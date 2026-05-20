import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { istd } from '../../model/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
@Input()getstudent!:Array<istd>
@Output()eventremove:EventEmitter<string>=new EventEmitter<string>()
@Output()eventaddedit:EventEmitter<istd>=new EventEmitter<istd>()

  constructor(private _matdailog :MatDialog ) { }

  ngOnInit(): void {
  }



  trackbystudent(index :number, student :istd){
      return student.stdId
    }


    deletbtn(id:string){
      let config=new MatDialogConfig()
      config.width='400 px'
      config.disableClose=true,
      config.data='Are You Delete Data Form Data BD'
    let matref=  this._matdailog.open(GetconformComponent, config)
    matref.afterClosed()
    .subscribe(isconform => {
      if(isconform){
this.eventremove.emit(id)
      }
    })

    }

    oneditbtn(std:istd){
this.eventaddedit.emit(std)
    }

}
