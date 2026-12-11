import { Component, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { ToastService } from '../../../core/services/toast-service';
import { MemberService } from '../../../core/services/member-service';
import { ActivatedRoute } from '@angular/router';
import { Member, EditableMember } from '../../../types/member';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-member-profile',
  imports: [DatePipe],
  templateUrl: './member-profile.html',
  styleUrl: './member-profile.css',
})
export class MemberProfile implements OnInit, OnDestroy{
  @ViewChild('editForm') editForm?: any
  private route = inject(ActivatedRoute)
  protected member = signal<Member | undefined>(undefined)
  private toast = inject(ToastService)
  protected memberService = inject(MemberService)
  protected editableMember?: EditableMember

  ngOnInit(){
    this.route.parent?.data.subscribe({
      next: (data) => {
        this.member.set(data['member']);
      }
    });
    this.editableMember = {
      displayName: this.member()?.displayName ?? '',
      description: this.member()?.description,
      city: this.member()?.city ?? '',
      country: this.member()?.country ?? ''
    }
  }

  updateProfile() {
    if(!this.member()) return;
    const updatedMember = {...this.member(), ...this.editableMember}
    console.log(updatedMember)
    this.toast.success('Profile updated successfully');
    this.memberService.editMode.set(false);
  }

  ngOnDestroy() {
    if(this.memberService.editMode()) {
      this.memberService.editMode.set(false);
    }
  }
}
