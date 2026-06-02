import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { MatDialog } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { Iproduct, IproductRes } from '../../models/product';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  Edutdata !: Iproduct
isInEditMode : boolean = false
@ViewChild('ProductForm') ProductForm !: NgForm
  constructor( private poductservice : ProductService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.onpatchvalue()
  }
  onProductsubmit(){
    if(this.ProductForm.valid){
      let proobj : Iproduct = {
        ...this.ProductForm.value,id:Date.now().toString()
      }
      this.ProductForm.reset()
      this.poductservice.onproductadd(proobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }  
  }

  onpatchvalue() {
    this.poductservice.EditPorductsub$.subscribe({
      next : data => {
        this.Edutdata = data
        this.isInEditMode = true
        this.ProductForm.form.patchValue(data)
      }
    })
  }

  onUpdate(){
    if(this.ProductForm.valid){
      let updatedobj : Iproduct = {
        ...this.ProductForm.value,id : this.Edutdata.id
      }
      this.ProductForm.reset()
      this.isInEditMode = false
      this.poductservice.onproductUpdate(updatedobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }

  }

}
