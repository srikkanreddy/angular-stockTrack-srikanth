import { TestBed } from '@angular/core/testing';

import { UtlisServiceService } from './utlis-service.service';

describe('UtlisServiceService', () => {
  let service: UtlisServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UtlisServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
