import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavreportComponent } from './navreport.component';

describe('NavreportComponent', () => {
  let component: NavreportComponent;
  let fixture: ComponentFixture<NavreportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavreportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
