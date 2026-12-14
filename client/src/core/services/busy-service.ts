import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BusyService {
  busyRequestCount =signal(0)

  busy()
  {
    this.busyRequestCount.update(count => count + 1);
    console.log('Request count increased:', this.busyRequestCount());
  }
  idle() {
    this.busyRequestCount.update(count => Math.max(count - 1, 0));
  }

}
