import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntegratComponent } from './integrat.component';

describe('IntegratComponent', () => {
  let component: IntegratComponent;
  let fixture: ComponentFixture<IntegratComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntegratComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntegratComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
