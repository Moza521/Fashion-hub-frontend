import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountOrder } from './account-order';

describe('AccountOrder', () => {
  let component: AccountOrder;
  let fixture: ComponentFixture<AccountOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
