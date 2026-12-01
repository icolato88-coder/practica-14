const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

const rl = readline.createInterface({ input, output });

// 3 salas (filas) x 4 franjas horarias (columnas): 1 = Ocupada, 0 = Disponible
const ocupacion = [
  [1, 0, 1, 1],
  [0, 1, 1, 0],
  [1, 1, 0, 0]
];

function mostrarResumen() {
  let totalGeneral = 0;

  console.log("\n--- Resumen de ocupación ---");
  console.table(ocupacion);

  for (let i = 0; i < ocupacion.length; i++) {
    let subtotalSala = 0;
    console.log(`Sala ${i + 1}:`);

    for (let j = 0; j < ocupacion[i].length; j++) {
      const estadoValor = ocupacion[i][j];
      const estadoTexto = estadoValor === 1 ? "Ocupada" : "Disponible";
      console.log(`  Franja horaria ${j + 1}: ${estadoTexto}`);

      if (estadoValor === 1) {
        subtotalSala++;
        totalGeneral++;
      }
    }

    console.log(`  Total franjas ocupadas en Sala ${i + 1}: ${subtotalSala}`);
  }

  console.log(`\nTotal general de franjas ocupadas: ${totalGeneral}\n`);
}

async function actualizarOcupacion() {
  const numSalas = ocupacion.length;
  const numFranjas = ocupacion[0].length;

  const salaRaw = await rl.question(`Ingrese el número de sala (1 a ${numSalas}): `);
  const franjaRaw = await rl.question(`Ingrese el número de franja horaria (1 a ${numFranjas}): `);
  const estadoRaw = await rl.question("Ingrese el nuevo estado (1 = Ocupada, 0 = Disponible): ");

  const salaNum = Number(salaRaw.trim());
  const franjaNum = Number(franjaRaw.trim());
  const estadoNum = Number(estadoRaw.trim());

  const salaValida = Number.isInteger(salaNum) && salaNum >= 1 && salaNum <= numSalas;
  const franjaValida = Number.isInteger(franjaNum) && franjaNum >= 1 && franjaNum <= numFranjas;
  const estadoValido = Number.isInteger(estadoNum) && (estadoNum === 0 || estadoNum === 1);

  if (!salaValida || !franjaValida || !estadoValido) {
    console.log("\nError: verifique que la sala esté entre 1 y 3, la franja entre 1 y 4 y el estado sea 1 o 0.\n");
    return;
  }

  ocupacion[salaNum - 1][franjaNum - 1] = estadoNum;
  const textoEstado = estadoNum === 1 ? "Ocupada" : "Disponible";
  console.log(`\nActualizado: Sala ${salaNum}, Franja ${franjaNum} -> ${textoEstado}.\n`);
}

async function iniciarMenu() {
  let ejecutando = true;

  while (ejecutando) {
    console.log("=== Control de Salas de Cómputo ===");
    console.log("1. Mostrar matriz y resumen de ocupación");
    console.log("2. Actualizar ocupación de una sala en una franja");
    console.log("3. Salir");

    const opcion = (await rl.question("Seleccione una opción (1-3): ")).trim();

    switch (opcion) {
      case "1":
        mostrarResumen();
        break;
      case "2":
        await actualizarOcupacion();
        break;
      case "3":
        ejecutando = false;
        console.log("Saliendo del programa...");
        break;
      default:
        console.log("\nError: opción inválida. Ingrese 1, 2 o 3.\n");
        break;
    }
  }

  rl.close();
}

iniciarMenu();