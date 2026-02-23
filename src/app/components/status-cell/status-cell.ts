import { Component } from '@angular/core';
import { I18nService } from '../../services/localization.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-cell',
  imports: [CommonModule],
  templateUrl: './status-cell.html',
  styleUrl: './status-cell.scss',
})
export class StatusCell {
 active = false;

  constructor(public i18n: I18nService) {}

  agInit(params: any): void {
    this.active = params.value;
  }

  refresh(params: any): boolean {
    this.active = params.value;
    return true;
  }
}
