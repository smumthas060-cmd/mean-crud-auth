import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustmoeDetailsComponent } from './custmoe-details.component';

describe('CustmoeDetailsComponent', () => {
  let component: CustmoeDetailsComponent;
  let fixture: ComponentFixture<CustmoeDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustmoeDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustmoeDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
