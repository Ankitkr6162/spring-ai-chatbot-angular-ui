import { Component, OnInit } from '@angular/core';
import { DocumentService } from 'src/app/services/document.service';

@Component({
  selector: 'app-document-manager',
  templateUrl: './document-manager.component.html',
  styleUrls: ['./document-manager.component.css']
})
export class DocumentManagerComponent implements OnInit {

 documents: string[] = [];
  uploading = false;

  constructor(private documentService: DocumentService) {}

  ngOnInit() {
    this.loadDocuments();
  }

  // upload(event: any) {
  //   const file = event.target.files[0];
  //   if (!file) return;

  //   this.uploading = true;

  //   this.documentService.upload(file).subscribe({
  //     next: () => {
  //       this.uploading = false;
  //       this.loadDocuments();
  //     },
  //     error: () => {
  //       this.uploading = false;
  //       alert('Upload failed');
  //     }
  //   });
  // }


  upload(event: any) {
  const files: FileList = event.target.files;
  if (!files || files.length === 0) return;

  this.uploading = true;

  this.documentService.uploadMultiple(files).subscribe({
    next: () => {
      this.uploading = false;
      this.loadDocuments();
    },
    error: () => {
      this.uploading = false;
      alert('Upload failed');
    }
  });
}


  loadDocuments() {
    this.documentService.list().subscribe((res) => {
      this.documents = res.documents;
    });
  }

  deleteDocument(file: string) {
    if (!confirm(`Delete ${file}?`)) return;

    this.documentService.delete(file).subscribe(() => {
      this.loadDocuments();
    });
  }

}
