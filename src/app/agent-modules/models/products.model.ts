export interface ProductsModel {
  otherProducts: string[];
  primeProducts: string[];
}
export interface ProductsItem {
    category: string
    productCode: number;
    productKey: string;
    productName: string;
} 

export interface Products {
    directProducts:{
        funerale:ProductsItem[]
        saving: ProductsItem[]
    }
   
}
