// Función genérica para validar montos numéricos
export function validarMonto <T extends number | string>(valor: T): number {
  const num:string | number = typeof valor === 'string' ? parseFloat(valor) : valor;
  
  if (isNaN(num) || num <= 0) {
    throw new Error(`Monto inválido: ${valor}`);
  }
  return num;
}

// Ejemplo de uso: validarMonto(100) o validarMonto("200")