import { Component, OnInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from 'src/app/service/crud.service';
 
@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit {
  censusForm: FormGroup;
 
  constructor(
    public formBuilder: FormBuilder,
    private router: Router,
    private ngZone: NgZone,
    private crudService: CrudService
  ) {
    this.censusForm = this.formBuilder.group({
      number_of_people: [''],
      street: [''],
      city: [''],
      state: [''],
      zip_code: [''],
      year: [''],
      census_taker_name: ['']
    })
  }
 
  ngOnInit(): void { }
 
  onSubmit(): any {
    this.crudService.AddCensus(this.censusForm.value)
      .subscribe({
        error: (err) => console.log(err)
      })
    this.ngZone.run(() => this.router.navigateByUrl('/books-list'));
  }
}
