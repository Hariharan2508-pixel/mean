import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { HttpClientModule, HttpClient } from '@angular/common/http'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] 
})
export class AppComponent {

  products: any[] = []
  product: any = {}
  editId: string | null = null
  apiUrl = 'http://localhost:3000/api/products'

  constructor(private http: HttpClient) {
    this.loadProducts()
  }

  loadProducts() {
    this.http.get<any[]>(this.apiUrl).subscribe(res => this.products = res)
  }

  saveProduct() {
    if (this.editId) {
      this.http.put(`${this.apiUrl}/${this.editId}`, this.product)
        .subscribe(() => {
          this.reset()
          this.loadProducts()
        })
    } else {
      this.http.post(this.apiUrl, this.product)
        .subscribe(() => {
          this.reset()
          this.loadProducts()
        })
    }
  }

  editProduct(p: any) {
    this.product = { ...p }
    this.editId = p._id
  }

  deleteProduct(id: string) {
    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe(() => this.loadProducts())
  }

  reset() {
    this.product = {}
    this.editId = null
  }
}