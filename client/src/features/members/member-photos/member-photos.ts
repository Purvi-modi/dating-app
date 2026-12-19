import { AsyncPipe } from '@angular/common';
import { Component, signal, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MemberService } from '../../../core/services/member-service';
import { Observable } from 'rxjs/internal/Observable';
import { Member, Photo } from '../../../types/member';
import { ImageUpload } from '../../../shared/image-upload/image-upload';
import { AccountService } from '../../../core/services/account-service';
import { User } from '../../../types/user';
import { StarButton } from '../../../shared/star-button/star-button';

@Component({
  selector: 'app-member-photos',
  imports: [ImageUpload, StarButton],
  templateUrl: './member-photos.html',
  styleUrls: ['./member-photos.css'],
})
export class MemberPhotos implements OnInit {

  protected photos = signal<Photo[]>([]);
  private route = inject(ActivatedRoute)
  protected memberService = inject(MemberService);
  private accountService = inject(AccountService);
  protected loading =signal(false);

  
  ngOnInit(){
    const memberId = this.route.parent?.snapshot.paramMap.get('id');
    if(memberId){
      this.memberService.getMemberPhotos(memberId).subscribe({
        next: photos => this.photos.set(photos)
      });
    }
  }

  onUploadImage(file: File) {
    this.loading.set(true);
    this.memberService.uploadPhoto(file).subscribe({
      next: photo => {
        this.memberService.editMode.set(false);
        this.loading.set(false);
        this.photos.update(photos => [...photos, photo]);
      },
      error: err => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  setMainPhoto(photo: Photo) {
    this.memberService.setMainPhoto(photo).subscribe({
      next: () => {
          const currentUser = this.accountService.currentUser();
          if(currentUser){
            currentUser.imageUrl = photo.url;
          }
          this.accountService.setCurrentUser(currentUser as User);
          this.memberService.member.update(member => ({
              ...member,
              imageUrl: photo.url
          }) as Member);
      }
    });
  }
}
