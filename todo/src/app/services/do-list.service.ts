import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DoListService {

  showPopUp: boolean = false;
  newItem: string = '';
  newItemDate: Date | null = null;

  doList: { text: string; date: Date }[] = [];

  openPopUp(): void {
    this.showPopUp = true;
  }

  closePopUp(): void {
    this.showPopUp = false;
  }

  addDoList(): void {
    if (this.newItem.trim() && this.newItemDate) {
      this.doList.push({
        text: this.newItem.trim(),
        date: this.newItemDate
      });

      this.newItem = '';
      this.newItemDate = null;
      this.closePopUp();
    }
  }
}
