import { Component } from '@angular/core';
import { SnackBarService } from '../../service/snackBar.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent {

  constructor(private _snackBar:SnackBarService){}
onSubmit(form:NgForm){
  console.log('Passport Application Details')
  console.log(form.value);
  this._snackBar.openSnackBar('Passport Application Form Submitted Successfully...!!')
}
}
