export interface Transaccion {
  tipo: 'deposito' | 'retiro';
  monto: number;
  fecha: Date;
}

export class CuentaBancaria {
  private _saldo: number;
  private transacciones: Transaccion[] = [];

  constructor(public id: string, saldoInicial: number = 0) {
    this._saldo = saldoInicial;
  }

  get saldo(): number {
    return this._saldo;
  }

  depositar(monto: number): void {
    if (monto <= 0) throw new Error("Monto de depósito debe ser positivo");
    this._saldo += monto;
    this.transacciones.push({ tipo: 'deposito', monto, fecha: new Date() });
  }

  retirar(monto: number): void {
    if (monto <= 0) throw new Error("Monto de retiro debe ser positivo");
    if (monto > this._saldo) throw new Error("Saldo insuficiente");
    this._saldo -= monto;
    this.transacciones.push({ tipo: 'retiro', monto, fecha: new Date() });
  }

  getTransacciones(): Transaccion[] {
    return [...this.transacciones];
  }
}