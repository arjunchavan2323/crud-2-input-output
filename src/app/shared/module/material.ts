import { NgModule } from "@angular/core";
import {MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';







let materials=[
    MatDialogModule,
    MatButtonModule,
    MatSnackBarModule,
    MatCardModule,
    MatIconModule

    
]



@NgModule({
    imports:[...materials],
    exports:[...materials]
})





export class materialmodal{

}