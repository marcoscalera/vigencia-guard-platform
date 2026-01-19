import { Component, ViewEncapsulation, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None
})
export class App {
  isDarkMode = false; 

  licenca = {
    nome: '',
    dataVencimento: ''
  };

  mensagem = '';
  status = ''; 

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
  }

  validarLicenca() {
    this.mensagem = 'Processando...';
    this.status = ''; 
    
    const porta = '5138'; 
    const url = `http://localhost:${porta}/api/Licenca/validar`;

    this.http.post<any>(url, this.licenca).subscribe({
      next: (res) => {
        this.mensagem = res.mensagem;
        this.status = res.status;
        
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        this.status = 'ERRO';
        
        if (err.status === 0) {
           this.mensagem = `Backend não respondeu na porta ${porta}. Verifique o terminal preto.`;
        } else if (err.error && err.error.mensagem) {
          this.mensagem = err.error.mensagem;
          if(err.error.status) this.status = err.error.status;
        } else {
          this.mensagem = 'Erro desconhecido.';
        }

        this.cdr.detectChanges();
      }
    });
  }
}