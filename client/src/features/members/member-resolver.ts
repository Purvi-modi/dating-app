import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { MemberService } from '../../core/services/member-service';
import {Member} from '../../types/member';
import { Router } from '@angular/router';
import { EMPTY } from 'rxjs';

export const memberResolver: ResolveFn<Member> = (route, state) => {
  const memberService = inject(MemberService);

  const router = inject(Router);
  const memberId = route.paramMap.get('id');

  if(!memberId) {
    router.navigate(['/not-found']);
    return EMPTY;
  }

  return memberService.getMember(memberId);
};
