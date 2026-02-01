import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelProduct } from './model-product';

describe('ModelProduct', () => {
  let component: ModelProduct;
  let fixture: ComponentFixture<ModelProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModelProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModelProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
