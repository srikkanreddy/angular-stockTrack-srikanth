import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { Subject } from 'rxjs';
import initialTransactions from '../../../../../assets/data/fund-transactions-data.json';

interface Transaction {
  id: number;
  depositDate: Date;
  transferType: 'CAD_TO_USD' | 'USD_TO_CAD' |'CAD_TO_CAD';
  amount: number;
  cadAmount: number;
  usdAmount: number;
  fxRate: number;
  isNorbertsGambit: boolean;
  type?:string;
}

@Component({
  selector: 'app-fund-transactions',
  templateUrl: './fund-transactions.component.html',
  styleUrls: ['./fund-transactions.component.css']
})
export class FundTransactionsComponent implements OnInit, OnDestroy {
  transactionForm!: FormGroup;
  private idCounter = 0;
  editingId: number | null = null;
  private destroy$ = new Subject<void>();
  
  // NEW: Visibility state tracker for the entry form
  isFormVisible = false;

  displayedColumns: string[] = ['depositDate', 'transferType', 'amount', 'cadAmount', 'usdAmount', 'fxRate', 'isNorbertsGambit', 'actions','type'];
  dataSource = new MatTableDataSource<Transaction>([]);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.transactionForm = this.fb.group({
      depositDate: ['', Validators.required],
      transferType: ['CAD_TO_USD', Validators.required],
      amount: [null, [Validators.required, Validators.min(0)]],
      cadAmount: [null, [Validators.min(0)]],
      usdAmount: [null, [Validators.min(0)]],
      fxRate: [null, [Validators.min(0)]],
      isNorbertsGambit: [false],
      type: ['CAD_TO_CAD', Validators.required],
    });

    this.loadEmbeddedJson();
  }

  private loadEmbeddedJson(): void {
    const rawData = initialTransactions as any[];
    const parsedData: Transaction[] = rawData.map(item => ({
      id: Number(item.id),
      depositDate: new Date(item.depositDate),
      transferType: (item.transferType),
      amount: Number(item.amount),
      cadAmount: Number(item.cadAmount),
      usdAmount: Number(item.usdAmount),
      fxRate: Number(item.fxRate),
      isNorbertsGambit: !!item.isNorbertsGambit,
      type:(item.type)
    }));

    this.dataSource.data = parsedData;
    if (parsedData.length > 0) {
      this.idCounter = Math.max(...parsedData.map(t => t.id));
    }
  }

  private calculateMissingValues(data: Partial<Transaction>): Partial<Transaction> {
    const type = data.transferType || 'CAD_TO_USD';
    const amt = data.amount != null ? Number(data.amount) : 0;
    let cad = data.cadAmount != null ? Number(data.cadAmount) : null;
    let usd = data.usdAmount != null ? Number(data.usdAmount) : null;
    let rate = data.fxRate != null ? Number(data.fxRate) : null;

    if (amt > 0) {
      if (type === 'CAD_TO_USD') {
        if (cad === null) cad = amt; 
        if (usd === null && rate !== null) {
          usd = Number((amt * rate).toFixed(2));
        } else if (usd !== null && rate === null) {
          rate = Number((usd / amt).toFixed(4));
        }
      } else {
        if (usd === null) usd = amt;
        if (cad === null && rate !== null) {
          cad = Number((amt * rate).toFixed(2));
        } else if (cad !== null && rate === null) {
          rate = Number((cad / amt).toFixed(4));
        }
      }
    }

    return {
      ...data,
      cadAmount: cad ?? 0,
      usdAmount: usd ?? 0,
      fxRate: rate ?? 1
    };
  }

  // NEW: Exposes or hides the creation panel safely
  toggleFormVisibility(visible: boolean): void {
    this.isFormVisible = visible;
    if (!visible) {
      this.transactionForm.reset({ transferType: 'CAD_TO_USD', isNorbertsGambit: false });
    }
  }

  onSubmit(): void {
    if (this.transactionForm.valid) {
      const currentData = this.dataSource.data;
      this.idCounter++;
      
      const formValues = this.transactionForm.getRawValue() as Partial<Transaction>;
      const finalizedValues = this.calculateMissingValues(formValues);

      const newTransaction: Transaction = {
        id: this.idCounter,
        depositDate: finalizedValues.depositDate!,
        transferType: finalizedValues.transferType!,
        amount: finalizedValues.amount!,
        cadAmount: finalizedValues.cadAmount!,
        usdAmount: finalizedValues.usdAmount!,
        fxRate: finalizedValues.fxRate!,
        isNorbertsGambit: finalizedValues.isNorbertsGambit!,
        type:finalizedValues.type!,
      };

      currentData.push(newTransaction);
      this.dataSource.data = [...currentData];
      
      // MODIFIED: Closes the form and restores the main primary action button view state
      this.toggleFormVisibility(false);
    }
  }

  startEdit(id: number): void {
    this.editingId = id;
  }

  saveEdit(): void {
    if (this.editingId !== null) {
      const index = this.dataSource.data.findIndex(t => t.id === this.editingId);
      if (index !== -1) {
        const updatedRow = this.calculateMissingValues(this.dataSource.data[index]);
        this.dataSource.data[index] = { ...this.dataSource.data[index], ...updatedRow };
      }
    }
    this.editingId = null;
    this.dataSource.data = [...this.dataSource.data];
  }

  deleteTransaction(id: number): void {
    const updatedData = this.dataSource.data.filter(transaction => transaction.id !== id);
    this.dataSource.data = updatedData;
    if (this.editingId === id) {
      this.editingId = null;
    }
  }

  updateField(element: Transaction, field: keyof Transaction, event: any): void {
    const target = event.target;
    let value: any;

    if (field === 'isNorbertsGambit') {
      value = event.checked;
    } else if (field === 'depositDate') {
      value = new Date(target.value);
    } else if (field === 'transferType') {
      value = target.value as 'CAD_TO_USD' | 'USD_TO_CAD';
    } else {
      value = target.value === '' ? null : Number(target.value);
    }

    (element as any)[field] = value;
  }

  calculateByCurrencyTotal(currency:any) {
    if (currency === "CAD") {
      return this.dataSource.data.reduce((accum, curr) => { return accum + (curr.cadAmount) }, 0)
    }
    if (currency === "USD") {
      return this.dataSource.data.reduce((accum, curr) => { return accum + (curr.usdAmount) }, 0)
    }
  }

  getTotalDepositCad(): number {
  return this.dataSource.data.reduce((total, item) => {
    return item.type === 'Deposit' ? total + (item.cadAmount || 0) : total;
  }, 0);
}

getTotalCADtransferAmount(): number {
  return this.dataSource.data.reduce((total, item) => {
    return  item.transferType === 'CAD_TO_USD' ? total + (item.cadAmount || 0) : total ;
  }, 0);
}

getTotalUStransferAmount(): number {
  return this.dataSource.data.reduce((total, item) => {
    return  item.transferType === 'CAD_TO_USD' ? total + (item.usdAmount || 0) : total ;
  }, 0);
}

  getTotalWithdrawCad(): number {
  return this.dataSource.data.reduce((total, item) => {
    return item.type === 'Withdraw' ? total + (item.cadAmount || 0) : total;
  }, 0);
}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
