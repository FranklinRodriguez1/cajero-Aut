import { CajeroService } from './src/services/CajeroService';
import { validarMonto } from './src/utils/validaciones';
import { createInterface } from 'readline';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

const cajero = new CajeroService();

const menu = `===== 🏧 CAJERO AUTOMÁTICO =====

Seleccione una opción:

1. Consultar saldo
2. Retirar dinero
3. Depositar dinero
4. Ver transacciones
9. Salir

================================
`;

async function main() {
  console.log("Bienvenido al Cajero Automático");

  // Autenticación
  let cuentaActual = null;
  while (!cuentaActual) {
    const id = await ask('Ingrese su ID de usuario: ');
    const pin = await ask('Ingrese su PIN: ');
    cuentaActual = cajero.autenticar(id.trim(), pin.trim());
    if (!cuentaActual) {
      console.log("ID o PIN incorrecto. Intente de nuevo.");
    }
  }

  console.log("Autenticación exitosa. Bienvenido!");

  // Menú de opciones
  let opcion = '';
  while (opcion !== '9') {
    console.log(menu);
    opcion = await ask('Seleccione una opción: ');

    try {
      switch (opcion.trim()) {
        case '1':
          console.log(`Saldo actual: $${cajero.consultarSaldo(cuentaActual)}`);
          break;
        case '2':
          const montoRetiro = await ask('Monto a retirar: ');
          cajero.retirar(cuentaActual, validarMonto(montoRetiro));
          console.log("Retiro exitoso.");
          break;
        case '3':
          const montoDeposito = await ask('Monto a depositar: ');
          cajero.depositar(cuentaActual, validarMonto(montoDeposito));
          console.log("Depósito exitoso.");
          break;
        case '4':
          console.log("Transacciones:", cuentaActual.getTransacciones());
          break;
        case '9':
          console.log("Gracias por usar el cajero. ¡Hasta luego!");
          break;
        default:
          console.log("Opción inválida.");
      }
    } catch (error) {
      console.log("Error:", (error as Error).message);
    }
  }

  rl.close();
}

main().catch(console.error);