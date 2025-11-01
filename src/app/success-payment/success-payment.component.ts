import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-success-payment',
    imports: [RouterModule],
    standalone:true,
    templateUrl: './success-payment.component.html',
    styleUrl: './success-payment.component.css'
})
export class SuccessPaymentComponent  implements OnInit {

  message: string = 'Procesando pago...';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token');

    if (!token) {
      this.message = 'Token no encontrado.';
      return;
    }

    // Llamar al backend para capturar el pago
    this.http.get(`http://localhost:8081/paypal/success?token=${token}`, { responseType: 'text' })
      .subscribe({
        next: (text) => {
          console.log('Respuesta del backend:', text);
          this.message = text;
        },
        error: (err) => {
          console.error(err);
          this.message = 'Error al capturar el pago.';
        }
      });
  }
}
