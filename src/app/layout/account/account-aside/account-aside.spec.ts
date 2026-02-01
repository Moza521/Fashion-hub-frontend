import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountAside } from './account-aside';

describe('AccountAside', () => {
  let component: AccountAside;
  let fixture: ComponentFixture<AccountAside>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountAside]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountAside);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
