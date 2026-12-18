// Funciones de análisis
// Indicadores del día con ciclos for...of

// Valor de una venta: cantidad × precio. Las demás funciones la usan.
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// Patrón ACUMULADOR: suma el valor de todas las ventas.
function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total = total + valorVenta(venta);
  }
  return total;
}

// Patrón ACUMULADOR: suma las unidades de todas las ventas.
function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades = unidades + venta.cantidad;
  }
  return unidades;
}

// Patrón MÁXIMO: devuelve el registro completo de la venta de mayor valor.
// Con el arreglo vacío no hay registro que devolver: devuelve null.
function ventaMayor(ventas) {
  if (ventas.length === 0) {
    return null;
  }
  let mayor = ventas[0];
  for (const venta of ventas) {
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

// ACUMULADOR + CONTADOR: promedio solo de las ventas válidas (cantidad > 0).
// Si no hay ventas válidas devuelve 0, para no dividir entre 0 (daría NaN).
function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total = total + valorVenta(venta);
      validas = validas + 1;
    }
  }
  if (validas === 0) {
    return 0;
  }
  return total / validas;
}

// ACUMULADOR con condición: total vendido en una ciudad.
// trim() quita espacios sobrantes y toLowerCase() pasa a minúscula,
// así "medellín " y "Medellín" cuentan como la misma ciudad.
function ventasPorCiudad(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

// ===== MiniReto día 3 · Versiones con métodos de arreglo =====

// Igual que totalVendido, pero con métodos:
// map convierte cada venta en su valor y reduce los suma empezando en 0.
function totalVendidoM(ventas) {
  return ventas
    .map((venta) => valorVenta(venta))
    .reduce((suma, valor) => suma + valor, 0);
}

// Igual que unidadesVendidas: map saca la cantidad y reduce las suma.
function unidadesVendidasM(ventas) {
  return ventas
    .map((venta) => venta.cantidad)
    .reduce((suma, cantidad) => suma + cantidad, 0);
}

// Igual que ventasPorCiudad: filter deja solo esa ciudad, map saca el valor y reduce suma.
function ventasPorCiudadM(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .filter((venta) => venta.ciudad.trim().toLowerCase() === buscada)
    .map((venta) => valorVenta(venta))
    .reduce((suma, valor) => suma + valor, 0);
}

// Deja una ciudad bien escrita: "medellín " → "Medellín", "Bogotá " → "Bogotá".
function nombreCiudad(texto) {
  const limpio = texto.trim().toLowerCase();
  return limpio[0].toUpperCase() + limpio.slice(1);
}

// Agrupa por ciudad y suma el valor vendido en cada una.
function totalPorCiudad(ventas) {
  return ventas.reduce((grupos, venta) => {
    const ciudad = nombreCiudad(venta.ciudad);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}

// Agrupa por producto y suma las unidades de cada uno.
function unidadesPorProducto(ventas) {
  return ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + venta.cantidad;
    return grupos;
  }, {});
}

// Los k productos que más dinero generaron, de mayor a menor.
function topProductosPorValor(ventas, k) {
  // 1. Agrupar: cuánto dinero generó cada producto
  const porProducto = ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + valorVenta(venta);
    return grupos;
  }, {});

  // 2. Convertir el diccionario en una lista de pares [producto, valor]
  const pares = Object.entries(porProducto);

  // 3. Copiar la lista con ... y ordenarla de mayor a menor
  const ordenados = [...pares].sort((a, b) => b[1] - a[1]);

  // 4. Quedarse con los primeros k
  return ordenados.slice(0, k);
}

// ===== MiniReto 4 =====

// Devuelve solo las ventas de una fecha. Si no hay ventas ese día, devuelve [].
function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

// ===== MiniReto 6 =====

// Función del compañero: clientes que compraron más de una vez.
// Tiene un ciclo dentro de otro ciclo: O(n²).
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// ===== MiniReto 7 =====

// Versión con cadena de métodos: se lee fácil, pero crea arreglos intermedios.
function totalCiudadCadena(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .map((venta) => ({ ...venta, ciudad: venta.ciudad.trim().toLowerCase() })) // 1. normaliza (arreglo nuevo)
    .filter((venta) => venta.ciudad === buscada)                              // 2. filtra (arreglo nuevo)
    .map((venta) => valorVenta(venta))                                       // 3. calcula el valor (arreglo nuevo)
    .reduce((suma, valor) => suma + valor, 0);                               // 4. suma (un solo número)
}

// Versión de una pasada: un solo ciclo y ningún arreglo nuevo.
function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

// ===== MiniReto 9 =====

// Versión con Set: un solo recorrido.
// "vistos" guarda los clientes que ya aparecieron; si aparece otra vez, es recurrente.
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }
  return [...recurrentes];
}

// Cuenta cuántas compras hizo cada cliente, con un Map: { C01 → 3, C02 → 2, ... }
function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const venta of ventas) {
    if (compras.has(venta.cliente)) {
      compras.set(venta.cliente, compras.get(venta.cliente) + 1);
    } else {
      compras.set(venta.cliente, 1);
    }
  }
  return compras;
}

// Versión con Map: los recurrentes son los clientes con más de 1 compra.
function clientesRecurrentesMap(ventas) {
  const compras = comprasPorCliente(ventas);
  const recurrentes = [];
  for (const par of compras) {
    const cliente = par[0];
    const cantidad = par[1];
    if (cantidad > 1) {
      recurrentes.push(cliente);
    }
  }
  return recurrentes;
}

// ===== MiniReto 10 =====

// Fuerza bruta: prueba todos los pares de productos. Dos for anidados: O(n²).
function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].nombre, catalogo[j].nombre];
      }
    }
  }
  return null;
}

// Optimizada: un solo recorrido con un Map de precios ya vistos. O(n).
// Para cada producto pregunta: ¿ya vi un producto que cueste lo que falta (valor - precio)?
function comboRegalo(catalogo, valor) {
  const vistos = new Map(); // precio → producto
  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento).nombre, producto.nombre];
    }
    vistos.set(producto.precio, producto);
  }
  return null;
}

// Producto que más veces aparece en las ventas de cada ciudad.
// Desempate: si dos productos aparecen las mismas veces, gana el que apareció primero en las ventas.
function productoEstrellaPorCiudad(ventas) {
  // 1. Contar: un Map por ciudad → { producto → veces }
  const conteo = new Map();
  for (const venta of ventas) {
    const ciudad = nombreCiudad(venta.ciudad);
    if (!conteo.has(ciudad)) {
      conteo.set(ciudad, new Map());
    }
    const productos = conteo.get(ciudad);
    if (productos.has(venta.producto)) {
      productos.set(venta.producto, productos.get(venta.producto) + 1);
    } else {
      productos.set(venta.producto, 1);
    }
  }

  // 2. Elegir el más frecuente de cada ciudad
  const estrellas = {};
  for (const parCiudad of conteo) {
    const ciudad = parCiudad[0];
    const productos = parCiudad[1];
    let mejor = null;
    let maximo = 0;
    for (const parProducto of productos) {
      if (parProducto[1] > maximo) {
        mejor = parProducto[0];
        maximo = parProducto[1];
      }
    }
    estrellas[ciudad] = mejor;
  }
  return estrellas;
}

// Primer cliente (en el orden de las ventas) que compró una sola vez. Dos recorridos: O(n).
function primerClienteUnico(ventas) {
  // 1er recorrido: contar las compras de cada cliente
  const compras = comprasPorCliente(ventas);
  // 2do recorrido: el primero, en orden, que tenga exactamente 1 compra
  for (const venta of ventas) {
    if (compras.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }
  return null;
}

// ===== MiniReto 11 =====

// Fuerza bruta: suma cada bloque de k días desde cero. O(n × k).
function mejorSemanaBruta(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }
  let mejorTotal = null;
  let mejorInicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma = suma + dias[j];
    }
    if (mejorTotal === null || suma > mejorTotal) {
      mejorTotal = suma;
      mejorInicio = i;
    }
  }
  return { total: mejorTotal, diaInicio: mejorInicio + 1 };
}

// Ventana deslizante: suma la primera ventana y luego suma el que entra y resta el que sale. O(n).
function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }
  // 1. Primera ventana: días 0 a k-1
  let suma = 0;
  for (let i = 0; i < k; i++) {
    suma = suma + dias[i];
  }
  let mejorTotal = suma;
  let mejorInicio = 0;

  // 2. Correr la ventana de a un día
  for (let i = k; i < dias.length; i++) {
    suma = suma + dias[i] - dias[i - k]; // entra dias[i], sale dias[i - k]
    if (suma > mejorTotal) {
      mejorTotal = suma;
      mejorInicio = i - k + 1;
    }
  }
  return { total: mejorTotal, diaInicio: mejorInicio + 1 };
}

// Dos productos cuya suma sea la mayor posible sin pasarse del presupuesto.
// Ordenar cuesta O(n log n) y los dos punteros O(n): en total O(n log n).
function parMasCercano(catalogo, presupuesto) {
  const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izq = 0;
  let der = ordenados.length - 1;
  let mejor = null;
  let mejorSuma = 0;

  while (izq < der) {
    const suma = ordenados[izq].precio + ordenados[der].precio;
    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejor = { productos: [ordenados[izq].nombre, ordenados[der].nombre], total: suma };
      }
      izq = izq + 1; // cabe: probar con uno más caro a la izquierda
    } else {
      der = der - 1; // se pasa: probar con uno más barato a la derecha
    }
  }
  return mejor;
}

// ===== MiniReto 12 =====

// Arma un arreglo con el total vendido de cada día del mes (posición 0 = día 1). O(n).
function totalesPorDia(ventas) {
  const dias = [];
  for (let i = 0; i < 30; i++) {
    dias.push(0);
  }
  for (const venta of ventas) {
    const dia = Number(venta.fecha.slice(8, 10)); // "2026-09-03" → 3
    dias[dia - 1] = dias[dia - 1] + valorVenta(venta);
  }
  return dias;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
  totalesPorDia,
};