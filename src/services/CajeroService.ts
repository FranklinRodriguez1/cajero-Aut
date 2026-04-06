import { CuentaBancaria } from '../models/CuentaBancaria';

export class CajeroService {
  private fondosCajero: number = 10000;
  private cuentas: Map<string, { cuenta: CuentaBancaria; pin: string }> = new Map();

  constructor() {
    // Simular cuentas de ejemplo
    this.cuentas.set('12345', { cuenta: new CuentaBancaria('12345', 500), pin: '1111' });
    this.cuentas.set('67890', { cuenta: new CuentaBancaria('67890', 1000), pin: '2222' });
  }

  autenticar(id: string, pin: string): CuentaBancaria | null {
    const entry = this.cuentas.get(id);
    if (entry && entry.pin === pin) {
      return entry.cuenta;
    }
    return null;
  }

  consultarSaldo(cuenta: CuentaBancaria): number {
    return cuenta.saldo;
  }

  depositar(cuenta: CuentaBancaria, monto: number): void {
    if (monto > this.fondosCajero) throw new Error("Fondos insuficientes en el cajero para depósito");
    cuenta.depositar(monto);
  }

  retirar(cuenta: CuentaBancaria, monto: number): void {
    if (monto > this.fondosCajero) throw new Error("Fondos insuficientes en el cajero");
    cuenta.retirar(monto);
    this.fondosCajero -= monto;
  }

  getFondosCajero(): number {
    return this.fondosCajero;
  }
}