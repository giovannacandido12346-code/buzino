import { Injectable, ConflictException, UnauthorizedException, InternalServerErrorException, OnModuleInit, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { Motorista } from '../motorista/schemas/motorista.schema';
import { Passageiro, PassageiroDocument } from '../passageiro/schemas/passageiro.schema';
import { RegisterDto, LoginDto } from './dto/register.dto';
import type { AuthenticatedUser } from './decorators/current-user.decorator';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectModel(Motorista.name) private readonly motoristas: Model<Motorista>,
    @InjectModel(Passageiro.name) private readonly passageiros: Model<PassageiroDocument>,
  ) {}

  onModuleInit(): void { this.secret(); }

  private secret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) throw new InternalServerErrorException('Configure JWT_SECRET com pelo menos 32 caracteres.');
    return secret;
  }

  async registrar(dto: RegisterDto) {
    const nascimento = new Date(dto.nascimento);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const aniversarioAindaNaoOcorreu = hoje.getMonth() < nascimento.getMonth() ||
      (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());
    if (aniversarioAindaNaoOcorreu) idade -= 1;
    if (Number.isNaN(nascimento.getTime()) || nascimento > hoje || idade < 18) {
      throw new BadRequestException('É necessário ter pelo menos 18 anos para criar uma conta.');
    }
    const email = dto.email.trim().toLowerCase();
    const [motorista, passageiro] = await Promise.all([
      this.motoristas.exists({ email }),
      this.passageiros.exists({ email }),
    ]);
    if (motorista || passageiro) throw new ConflictException('Este e-mail já está cadastrado.');

    const senha = await bcrypt.hash(dto.senha, 12);
    let documento: any;
    if (dto.perfil === 'motorista') {
      if (!dto.cnh || !dto.placa || !dto.modelo || !dto.ano) {
        throw new ConflictException('Para o cadastro de motorista, informe CNH, placa, modelo e ano do veículo.');
      }
      documento = await this.motoristas.create({
        nome: dto.nome.trim(), email, senha, nascimento,
        telefone: dto.telefone, cnh: dto.cnh, placa: dto.placa, modelo: dto.modelo,
        ano: dto.ano, ArCondicionado: dto.ArCondicionado ?? false,
      });
    } else {
      if (!dto.cpf) throw new ConflictException('CPF é obrigatório para passageiro.');
      documento = await this.passageiros.create({
        nome: dto.nome.trim(), email, senha, nascimento,
        telefone: dto.telefone, cpf: dto.cpf, endereco: dto.endereco,
      });
    }
    return this.gerarSessao(documento, dto.perfil);
  }

  async entrar(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const [motorista, passageiro] = await Promise.all([
      this.motoristas.findOne({ email }).select('+senha').exec(),
      this.passageiros.findOne({ email }).select('+senha').exec(),
    ]);
    const encontrado = motorista ? { documento: motorista, perfil: 'motorista' as const } :
      passageiro ? { documento: passageiro, perfil: 'passageiro' as const } : null;
    if (!encontrado || !encontrado.documento.senha ||
        !(await bcrypt.compare(dto.senha, encontrado.documento.senha))) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }
    return this.gerarSessao(encontrado.documento, encontrado.perfil);
  }

  private gerarSessao(documento: any, perfil: 'motorista' | 'passageiro') {
    const user: AuthenticatedUser = {
      sub: String(documento._id), email: documento.email, perfil, nome: documento.nome,
    };
    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payload = Buffer.from(JSON.stringify({ ...user, iat: now, exp: now + 60 * 60 * 8 })).toString('base64url');
    const content = `${header}.${payload}`;
    const signature = createHmac('sha256', this.secret()).update(content).digest('base64url');
    return { access_token: `${content}.${signature}`, token_type: 'Bearer', expires_in: 28800, usuario: user };
  }

  validarToken(token: string): AuthenticatedUser {
    try {
      const [header, payload, signature] = token.split('.');
      if (!header || !payload || !signature) throw new Error('invalid');
      const headerData = JSON.parse(Buffer.from(header, 'base64url').toString());
      if (headerData.alg !== 'HS256' || headerData.typ !== 'JWT') throw new Error('invalid');
      const expected = createHmac('sha256', this.secret()).update(`${header}.${payload}`).digest();
      const received = Buffer.from(signature, 'base64url');
      if (received.length !== expected.length || !timingSafeEqual(received, expected)) throw new Error('invalid');
      const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
      if (!data.exp || data.exp <= Math.floor(Date.now() / 1000) || !['motorista', 'passageiro'].includes(data.perfil)) throw new Error('expired');
      return { sub: data.sub, email: data.email, perfil: data.perfil, nome: data.nome };
    } catch {
      throw new UnauthorizedException('Token inválido ou expirado.');
    }
  }

  async perfilAtual(user: AuthenticatedUser): Promise<Record<string, unknown>> {
    const documento = user.perfil === 'motorista'
      ? await this.motoristas.findById(user.sub).select('-senha').lean().exec()
      : await this.passageiros.findById(user.sub).select('-senha').lean().exec();
    if (!documento) throw new UnauthorizedException('Usuário não encontrado.');
    return { ...documento, perfil: user.perfil };
  }
}
