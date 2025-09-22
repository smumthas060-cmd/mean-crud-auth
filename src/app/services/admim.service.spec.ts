import { TestBed } from '@angular/core/testing';

import { AdmimService } from './admin.service';

describe('AdmimService', () => {
  let service: AdmimService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdmimService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
