import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, PerfilUsuario } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cadastro', standalone: true, imports: [ReactiveFormsModule],
  templateUrl: './cadastro.html', styleUrl: './cadastro.css'
})
export class Cadastro {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  erroCadastro = '';
  enviando = false;

  cadastroForm = this.fb.nonNullable.group({
    perfil: ['passageiro' as PerfilUsuario, Validators.required],
    nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(8)]],
    confirmarSenha: ['', Validators.required],
    nascimento: ['', Validators.required],
    telefone: ['', Validators.required],
    cpf: [''],
    cnh: [''],
    placa: [''],
    modelo: [''],
    ano: [new Date().getFullYear()],
    ArCondicionado: [false],
    termos: [false, Validators.requiredTrue],
  }, { validators: this.senhasIguais });

  constructor() { this.atualizarValidacoesPerfil(); }

  senhasIguais(control: AbstractControl): ValidationErrors | null {
    const senha = control.get('senha')?.value;
    const confirmar = control.get('confirmarSenha')?.value;
    return !senha || !confirmar || senha === confirmar ? null : { senhasDiferentes: true };
  }

  alterarPerfil(perfil: PerfilUsuario): void {
    this.cadastroForm.controls.perfil.setValue(perfil);
    this.atualizarValidacoesPerfil();
  }

  private atualizarValidacoesPerfil(): void {
    const motorista = this.cadastroForm.controls.perfil.value === 'motorista';
    const campos = motorista
      ? { cpf: [], cnh: [Validators.required], placa: [Validators.required], modelo: [Validators.required], ano: [Validators.required, Validators.min(1950)] }
      : { cpf: [Validators.required], cnh: [], placa: [], modelo: [], ano: [] };
    for (const [nome, validadores] of Object.entries(campos)) {
      const control = this.cadastroForm.get(nome);
      control?.setValidators(validadores);
      control?.updateValueAndValidity();
    }
  }

  cadastrar(): void {
    if (this.cadastroForm.invalid || this.enviando) {
      this.cadastroForm.markAllAsTouched();
      return;
    }
    this.enviando = true;
    this.erroCadastro = '';
    const { confirmarSenha, termos, ...dados } = this.cadastroForm.getRawValue();
    this.authService.cadastrar(dados).subscribe({
      next: sessao => {
        this.enviando = false;
        this.router.navigate([sessao.usuario.perfil === 'motorista' ? '/dashboard/motorista' : '/dashboard/passageiro']);
      },
      error: erro => {
        this.enviando = false;
        this.erroCadastro = erro?.error?.message ?? 'Não foi possível concluir o cadastro. Verifique os dados e tente novamente.';
      }
    });
  }

  fecharCadastro(): void { this.router.navigate(['/']); }
}
