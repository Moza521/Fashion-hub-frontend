import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountAddress } from './account-address';

describe('AccountAddress', () => {
  let component: AccountAddress;
  let fixture: ComponentFixture<AccountAddress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountAddress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountAddress);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
