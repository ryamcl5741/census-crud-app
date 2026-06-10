import { Component, OnInit } from "@angular/core";
import { CrudService } from "src/app/service/crud.service";

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list-component.css']
})
export class BookListComponent implements OnInit {
  Census: any = [];

  constructor(private crudService: CrudService) {}

  ngOnInit(): void {
    this.crudService.GetCensus().subscribe(data => {
      this.Census =data;
    });
  }
  onDelete(id: any): any{
    this.crudService.DeleteCensus(id)
    .subscribe(res =>{
      console.log(res);
    })
    location.reload();
  }
}