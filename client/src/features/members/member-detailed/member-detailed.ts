import { Component, inject, OnInit, signal } from '@angular/core';
import { MemberService } from '../../../core/services/member-service';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter, Observable } from 'rxjs';
import { Member } from '../../../types/member';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-member-detailed',
  imports: [AsyncPipe, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './member-detailed.html',
  styleUrl: './member-detailed.css',
})
export class MemberDetailed implements OnInit{
  private memberService = inject(MemberService)
  private route = inject(ActivatedRoute)
  private router = inject(Router) 
  protected member$?: Observable<Member>
  protected title = signal<string | undefined>('Profile')

  ngOnInit(){
    this.member$ = this.loadMember()
    this.title.set(this.route.firstChild?.snapshot?.title)

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe({
      next: () => {
        this.title.set(this.route.firstChild?.snapshot?.title)
        console.log(this.route.firstChild?.snapshot?.title)
        console.log(this.title())
      }
    })
  }

  loadMember() {
    const id = this.route.snapshot.paramMap.get('id')
    if(!id){
      return ;
    }
    return this.memberService.getMember(id)
  }
}
