import { ServiceBase } from "./serviceBase";

export class productServices extends ServiceBase{
    
    static getProducts = async () => {
        const productResponse = await fetch(this.getUrl('/products?limit=190'),{
             cache:"force-cache",
             next:{
              revalidate:(60*60)
             }
        });
        const data = await productResponse.json()
        return data.products
    }

    static getProductCategory = async (category:string) => {
       const res = await fetch(this.getUrl(`/products/category/${category}`));
    if (!res.ok) {
      throw new Error(`Failed to fetch category: ${category} (status: ${res.status})`);
    }
    return res.json();
    }


   static getProductId = async (id: number) => {
    const res = await fetch(productServices.getUrl(`/products/${id}`));
    if (!res.ok) throw new Error("Failed to fetch product");
    const data = await res.json();
    return data;
  }
}

