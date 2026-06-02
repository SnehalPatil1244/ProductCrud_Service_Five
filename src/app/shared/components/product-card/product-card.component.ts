import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
productArr !: Iproduct[]
  constructor(private productservice : ProductService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.productservice.fetchproducts().subscribe({
      next : data => {
        this.productArr = data
      }
    })
  }

  onRemove(id : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This Id ${id}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.productservice.onRemoveproduct(id)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)
        })
      }
    })
  }

  onEdit(product : Iproduct){
    this.productservice.EditPorductsub$.next(product)
  }

  trackByFun(index : number, product : Iproduct){
    return product.id
  }

}
