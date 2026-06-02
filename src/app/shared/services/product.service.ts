import { Injectable } from '@angular/core';
import { Iproduct, IproductRes } from '../models/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  EditPorductsub$ : Subject<Iproduct> = new Subject<Iproduct>()

  ProductArr : Array<Iproduct> = [
    {
      id: "p101",
      title: "iPhone 15",
      price: 79999,
      description: "Apple smartphone with A16 Bionic chip",
      category: "Electronics",
      image: "https://easyphones.co.in/cdn/shop/files/Apple_iPhone_15_Plus_-_Refurbished_Pink.png?v=1755514789"
    },
    {
      id: "p102",
      title: "Samsung Galaxy S24",
      price: 74999,
      description: "Samsung flagship Android smartphone",
      category: "Electronics",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3FqhJwiWriX-Tw8ozEw1eOXBriYd76HJc6w&s"
    },
    {
      id: "p103",
      title: "Nike Running Shoes",
      price: 4999,
      description: "Comfortable running shoes for daily use",
      category: "Fashion",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ78Wu9XMX6qlY3oVMPFPDE-KWszw875fzCA&s"
    },
    {
      id: "p104",
      title: "Wooden Study Table",
      price: 8999,
      description: "Modern wooden table for study and office",
      category: "Furniture",
      image: "https://ebansal.com/cdn/shop/products/Maurice_Solid_Sheesham_Wood_Study_Table_Ladder_Natural_Finish.jpg?v=1746000327"
    },
    {
      id: "p105",
      title: "Dell Inspiron Laptop",
      price: 55999,
      description: "15.6 inch laptop with Intel i5 processor",
      category: "Electronics",
      image: "https://5.imimg.com/data5/US/VN/MY-47279100/dell-laptop-500x500.jpg"
    },
    {
      id: "p106",
      title: "Sony Wireless Headphones",
      price: 8999,
      description: "Noise cancelling bluetooth headphones",
      category: "Electronics",
      image: "https://sony.scene7.com/is/image/sonyglobalsolutions/WH-CH720N_Product_intro_Pink_01_M?$productIntroPlatemobile$&fmt=png-alpha"
    },
    {
      id: "p107",
      title: "Puma Sports T-Shirt",
      price: 1499,
      description: "Breathable sportswear for workouts",
      category: "Fashion",
      image: "https://m.media-amazon.com/images/I/51qC+2aiI5L._SX679_.jpg"
    },
    {
      id: "p108",
      title: "Office Chair",
      price: 6999,
      description: "Ergonomic chair with back support",
      category: "Furniture",
      image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTQDEPkIY_zDSk01dmVwixcBSO5kI-a9bKWqxf1NJ7Dfzmy4u5_qjtgT3z2Tq_afrSqcmD4_c47srn-Di06f_3vCNTfBIf1JbgPD9bReEN_"
    },
    {
      id: "p109",
      title: "Boat Smartwatch",
      price: 2999,
      description: "Fitness smartwatch with heart rate monitor",
      category: "Electronics",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLASa1Y1O0dq5OJlpPC5GjkJLBu2oybgIB_g&s"
    },
    {
      id: "p110",
      title: "Adidas Backpack",
      price: 2499,
      description: "Stylish backpack for college and travel",
      category: "Fashion",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOj3kxNQBDZtzlQpCxkC59e2SVg66fUVTtJA&s"
    },
    {
      id: "p111",
      title: "LED Study Lamp",
      price: 1299,
      description: "Adjustable LED lamp with touch control",
      category: "Home Decor",
      image: "https://images.naptol.com/usr/local/csp/staticContent/product_images/horizontal/750x750/12616486_LL6-1.jpg"
    },
    {
      id: "p112",
      title: "LG Smart TV",
      price: 42999,
      description: "43 inch 4K Ultra HD Smart LED TV",
      category: "Electronics",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd58wF1FyXUvWABJKPgIhmY6bAjWiL3g2Mxw&s"
    }
  ]

  constructor() { }
  fetchproducts() :Observable<Iproduct[]>{
    return of(this.ProductArr)
  }

  onproductadd(proobj : Iproduct) : Observable<IproductRes>{
    this.ProductArr.push(proobj)
    return of({
      msg : `The New Product Is ${proobj.id} Is Added Successfully !!`,
      data : proobj
    })
  }

  onRemoveproduct(id : string) : Observable<IproductRes>{
    let getindex = this.ProductArr.findIndex(s => s.id === id)
     let removeid = this.ProductArr.splice(getindex,1)
    return of({
      msg : `The Product With Id ${removeid[0].id} Is Removed Successfully !! `,
      data : removeid[0]
    })
  }

  onproductUpdate(updatedobj : Iproduct) : Observable<IproductRes>{
    let getindex = this.ProductArr.findIndex(s => s.id === updatedobj.id)
    this.ProductArr[getindex] = updatedobj
    return of({
      msg : `The Product Is ${updatedobj.id} Is Updated Successfully !!`,
      data : updatedobj
    })
  }

  
}
