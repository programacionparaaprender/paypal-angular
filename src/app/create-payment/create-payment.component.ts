import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
    selector: 'app-create-payment',
    imports: [RouterModule],
    standalone:true,
    templateUrl: './create-payment.component.html',
    styleUrl: './create-payment.component.css'
})
export class CreatePaymentComponent {
  router = inject(Router);
  message= ''
  constructor(){

  }
 
  async sendPayment(){
    try {
      const response = await fetch('http://localhost:8081/paypal/create-order', {
        method: 'POST',
      });
      const text = await response.text();

      console.log('Respuesta del backend:', text);

      // Buscar el enlace de aprobación en el texto de la respuesta
      const match = text.match(/Aprobar en:\s*(https[^\s]+)/);
      if (match && match[1]) {
        const approveUrl = match[1];
        this.setMessage('Redirigiendo a PayPal...');
        window.location.href = approveUrl; // 🔁 redirige al sandbox de PayPal
      } else {
        this.setMessage('No se encontró el enlace de aprobación.');
      }
    } catch (error) {
      console.error('Error al crear la orden:', error);
      this.setMessage('Error al crear la orden.');
    } finally {
      //setLoading(false);
    }
  }
  setMessage(text:string){
    this.message = text;
  }
  goBack(){
    this.router.navigate(['']);
  }

  async addEmployee(){
    try{

    }catch(error){

    }
  }

}
