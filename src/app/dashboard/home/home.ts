import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IReport } from '../../core/models/report.model';
import { ReportService } from '../../core/services/report/report-service';
import { PopupService } from '../../core/services/popup.service';
import { PurchaseService } from '../../core/services/purchase/purchase-service';
import { IPurchase } from '../../core/models/purchase.model';
import { CurrencyPipe, DatePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [DatePipe, SlicePipe, CurrencyPipe, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  reportData!: IReport;
  purchasesData!: IPurchase[];

  constructor(
    private _reportService: ReportService,
    private _popupService: PopupService,
    private _purchaseService: PurchaseService,
  ) {}

  start: string = '';
  end: string = '';

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this._reportService.getReport(this.start, this.end).subscribe({
      next: (res) => {
        if (res && res.data) {
          this.reportData = { ...res.data };
        }
      },
      error: () => this._popupService.show('Error loading report', 'error'),
    });

    this._purchaseService.getAllPurchase().subscribe({
      next: (res) => {
        if (res) this.purchasesData = res.data;
      },
    });
  }

  applyFilter() {
    this.loadDashboardData();
  }
}
