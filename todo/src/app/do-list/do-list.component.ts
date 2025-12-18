import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { DoListService } from "../services/do-list.service";

@Component({
  selector: "app-do-list",
  templateUrl: "./do-list.component.html",
  styleUrls: ["./do-list.component.css"]
})
export class DoListComponent implements OnInit {
  searchTerm: string = "";
  filteredList: any[] = [];

  constructor(public doListService: DoListService, private router: Router) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  onDateChange(value: string): void {
    this.doListService.newItemDate = value ? new Date(value) : null;
  }

  applyFilters(): void {
    if (!this.searchTerm.trim()) {
      this.filteredList = this.doListService.doList;
    } else {
      this.filteredList = this.doListService.doList.filter(item =>
        item.text.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  deleteItem(index: number): void {
    this.doListService.doList.splice(index, 1);
    this.applyFilters();
  }

  isLate(date : Date): boolean {
    const today = new Date();
    return date < today;
  }

  goBack(): void {
    this.router.navigate(["/"]);
  }
}
