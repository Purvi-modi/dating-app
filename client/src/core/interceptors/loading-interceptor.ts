import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { delay } from 'rxjs/operators';
import { BusyService } from '../services/busy-service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const busyService = inject(BusyService);
  
  busyService.busy();
  console.log('Request started');
 
  return next(req).pipe(
    delay(500),
    finalize(() => busyService.idle())
  );
};
