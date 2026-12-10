import { AsyncPipe } from '@angular/common';
import { Component, signal, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MemberService } from '../../../core/services/member-service';
import { Observable } from 'rxjs/internal/Observable';
import { Photo } from '../../../types/member';

@Component({
  selector: 'app-member-photos',
  imports: [AsyncPipe],
  templateUrl: './member-photos.html',
  styleUrls: ['./member-photos.css'],
})
export class MemberPhotos {

  protected photos$?:  Observable<Photo[]>;
  private route = inject(ActivatedRoute)
  private memberService = inject(MemberService);
  
  constructor(){
    const memberId = this.route.parent?.snapshot.paramMap.get('id');
    if(memberId){
      this.photos$ = this.memberService.getMemberPhotos(memberId);
    }
  }

  get photoMocks() {
    return Array.from({length:20},(_,i )=>({
      url: '/user.png'
    }))
  }
}
