import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpSComponent } from './help-s.component';

describe('HelpSComponent', () => {
  let component: HelpSComponent;
  let fixture: ComponentFixture<HelpSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelpSComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelpSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
