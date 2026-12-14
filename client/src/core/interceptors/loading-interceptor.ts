import { HttpEvent, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, of, tap } from 'rxjs';
import { delay } from 'rxjs/operators';
import { BusyService } from '../services/busy-service';

const cache = new Map<string, HttpEvent<unknown>>();

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const busyService = inject(BusyService);

  if(req.method === 'GET'){
    const cachedResponse = cache.get(req.url);
    if(cachedResponse){
      return of(cachedResponse);
    }
  }
  
  busyService.busy();
  console.log('Request started');
 
  return next(req).pipe(
    delay(500),
    tap(response =>{
      cache.set(req.url, response);
    }),
    finalize(() => busyService.idle())
  );
};
