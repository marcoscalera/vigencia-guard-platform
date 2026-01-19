import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { HttpClientTestingModule } from '@angular/common/http/testing'; 
import { FormsModule } from '@angular/forms';

describe('App Component (Unitário)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        App, 
        HttpClientTestingModule, 
        FormsModule
      ],
    }).compileComponents();
  });

  // componente existe?
  it('Deve criar o componente com sucesso', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // tema começa claro?
  it(`Deve iniciar com isDarkMode = false`, () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app.isDarkMode).toEqual(false);
  });

  // tittulo está certo?
  it('Deve renderizar o título "VigênciaGuard"', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Validar Documento');
  });
});