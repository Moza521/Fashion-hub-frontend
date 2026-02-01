import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddressModel } from './address-model';

describe('AddressModel', () => {
  let component: AddressModel;
  let fixture: ComponentFixture<AddressModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddressModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddressModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
