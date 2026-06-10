import { Component, OnInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from 'src/app/service/crud.service';
 
@Component({
  selector: 'app-edit-book',
  templateUrl: './edit-book.component.html',
  styleUrls: ['./edit-book.component.css']
})
export class EditBookComponent implements OnInit {
  getId: any;
  censusForm: FormGroup;
 
  constructor(
    public formBuilder: FormBuilder,
    private router: Router,
    private ngZone: NgZone,
    private activatedRoute: ActivatedRoute,
    private crudService: CrudService
  ) {
    this.getId = this.activatedRoute.snapshot.paramMap.get('id');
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
 
  ngOnInit(): void {
    this.crudService.GetSingleCensus(this.getId).subscribe(data => {
      this.censusForm.setValue({
        number_of_people: data.number_of_people,
        street: data.street,
        city: data.city,
        state: data.state,
        zip_code: data.zip_code,
        year: data.year,
        census_taker_name: data.census_taker_name
      });
    });
  }
 
  onSubmit(): any {
    this.crudService.UpdateCensus(this.getId, this.censusForm.value)
      .subscribe({
        error: (err) => console.log(err)
      })
    this.ngZone.run(() => this.router.navigateByUrl('/books-list'));
  }
}
