import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `<img [src]="params.value" width="50" height="50" style="object-fit:cover;border-radius:6px">`
})
export class ImageCellComponent {
  params: any;
  agInit(params: any):void {
    this.params = params;
  }
}
