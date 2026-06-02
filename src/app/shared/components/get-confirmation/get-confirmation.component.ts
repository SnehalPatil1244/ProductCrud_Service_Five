import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IproductRes } from '../../models/product';

@Component({
  selector: 'app-get-confirmation',
  templateUrl: './get-confirmation.component.html',
  styleUrls: ['./get-confirmation.component.scss']
})
export class GetConfirmationComponent implements OnInit {
getmsg !: string
  constructor(private matdialogref : MatDialogRef<IproductRes>,
    @Inject(MAT_DIALOG_DATA) msg :string
  ) { this.getmsg = msg}

  ngOnInit(): void {
  }

  onclose(flag : boolean){
    this.matdialogref.close(flag)

  }

}
