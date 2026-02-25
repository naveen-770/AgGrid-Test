import { Component, inject } from '@angular/core';
import { LocalizationService } from '../../services/localization.service';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-status-cell',
  imports: [CommonModule],
  templateUrl: './status-cell.html',
  styleUrl: './status-cell.scss',
})
export class StatusCell {
  active = false;
  public i18n = inject(LocalizationService);

  agInit(params: any): void {
    this.active = params.value;
  }

  refresh(params: any): boolean {
    this.active = params.value;
    return true;
  }
}
