// 1.er bimestre de POO: clases y objetos en C# por consola, sin API.
// Sale de la guía de estudio del laboratorio (abril: atributos privados,
// getters/setters, constructores encadenados con this y el examen de CuentaBancaria).
//
// 50 blancas (1-50, fáciles): una clase con atributos privados, propiedades que
// validan y dos o tres métodos, probada en Program.cs.
// 50 negras (51-100, difíciles): constructores sobrecargados, static y varias
// clases que colaboran.
//
// Cada fila: [sección, título, clases, métodos, Program.cs].

const BLANCAS = [
  // ---------- Atributos y métodos (1-25) ----------
  ['clases', 'Cuenta bancaria', 'CuentaBancaria con titular y saldo privados. El saldo nunca puede quedar negativo.', 'Depositar(monto) y Extraer(monto): no aceptan montos ≤ 0 y no se puede extraer más que el saldo. MostrarSaldo().', 'Crear dos cuentas, depositar en las dos, intentar extraer de más en una y mostrar los saldos.'],
  ['clases', 'Lámpara', 'Lampara con marca, potencia (watts) y encendida (bool), todos privados.', 'Encender(), Apagar() y Alternar(). Mostrar() dice "Encendida" o "Apagada".', 'Crear una lámpara, alternarla tres veces con un for y mostrar el estado en cada vuelta.'],
  ['clases', 'Podómetro', 'Podometro con dueño, pasos y metaDiaria privados.', 'DarPasos(n) suma solo si n > 0; Reiniciar() vuelve a 0; LlegoALaMeta() devuelve bool.', 'Sumar pasos en tres tandas y mostrar si llegó a la meta antes y después de reiniciar.'],
  ['clases', 'Pava eléctrica', 'Pava con capacidad (litros), aguaActual y temperatura privados.', 'Cargar(litros) sin pasar la capacidad; Calentar() sube 10 grados hasta 100; Vaciar().', 'Cargarla, calentarla con un while hasta que hierva y mostrar cuántas veces se llamó a Calentar().'],
  ['clases', 'Celular con batería', 'Celular con modelo y bateria (0 a 100) privados.', 'Usar(minutos) baja 1 % cada 5 minutos sin pasar de 0; Cargar(porcentaje) sin pasar de 100; EstaApagado().', 'Usarlo 600 minutos, mostrar que se apagó, cargarlo 50 % y mostrar la batería.'],
  ['clases', 'Auto y nafta', 'Auto con patente, capacidadTanque, nafta y kilometraje privados.', 'CargarNafta(litros) hasta llenar el tanque; Viajar(km) gasta 1 litro cada 10 km y suma kilómetros; si no alcanza, no viaja.', 'Cargar nafta, hacer dos viajes (uno que no alcance) y mostrar nafta y kilometraje.'],
  ['clases', 'Alumno con notas', 'Alumno con nombre y tres notas privadas (de 1 a 10).', 'Promedio() devuelve double y Aprobo() devuelve true si el promedio es 6 o más.', 'Crear dos alumnos, uno aprobado y otro no, y mostrar promedio y condición.'],
  ['clases', 'Producto de kiosco', 'Producto con nombre, precio y stock privados.', 'Vender(cantidad) solo si hay stock; Reponer(cantidad); ValorDelStock() = precio × stock.', 'Vender, intentar vender más de lo que hay, reponer y mostrar el valor del stock.'],
  ['clases', 'Rectángulo', 'Rectangulo con base y altura privadas, siempre mayores a 0.', 'Area(), Perimetro() y EsCuadrado().', 'Crear tres rectángulos y mostrar cuál tiene más área.'],
  ['clases', 'Termómetro', 'Termometro con ubicacion y grados (double) privados.', 'Subir(g) y Bajar(g); AFahrenheit() devuelve la conversión; Estado() dice "frío" (< 15), "templado" o "calor" (> 28).', 'Simular un día con cuatro cambios de temperatura y mostrar el estado después de cada uno.'],
  ['clases', 'Reproductor de música', 'Reproductor con cancionActual, volumen (0 a 100) y reproduciendo privados.', 'Play(), Pausa(), SubirVolumen() y BajarVolumen() de a 10 sin salir del rango.', 'Subir el volumen 12 veces con un for y mostrar que se queda en 100.'],
  ['clases', 'Personaje de videojuego', 'Personaje con nombre, vida (0 a 100) y nivel privados.', 'RecibirDanio(n) no baja de 0; Curar(n) no pasa de 100; EstaVivo().', 'Simular tres golpes y una cura y mostrar la vida después de cada acción.'],
  ['clases', 'Alcancía', 'Alcancia con dueño, ahorro, meta y rota (bool) privados.', 'Meter(monto) solo si no está rota; Romper() devuelve el ahorro y la deja en 0; CuantoFalta().', 'Meter plata tres veces, mostrar cuánto falta, romperla e intentar meter de nuevo.'],
  ['clases', 'Semáforo', 'Semaforo con esquina y color ("rojo", "amarillo" o "verde") privados.', 'Avanzar() pasa al color siguiente en orden (verde, amarillo, rojo); PuedenPasarLosAutos() devuelve true solo en verde.', 'Avanzar cinco veces con un for y mostrar el color en cada vuelta.'],
  ['clases', 'Cafetera', 'Cafetera con capacidadMaxima y cantidadActual (ml) privados.', 'LlenarCafetera(), ServirTaza(ml) (si no alcanza, sirve lo que queda), Vaciar() y AgregarCafe(ml) sin pasar el máximo.', 'Llenarla, servir tazas hasta vaciarla con un while y contar cuántas salieron.'],
  ['clases', 'Tarjeta de transporte', 'TarjetaTransporte con numero y saldo privados; el saldo puede bajar hasta -500.', 'Cargar(monto) solo si es > 0; Viajar(tarifa) solo si después del viaje el saldo no queda debajo de -500.', 'Viajar hasta que no le alcance, cargar y volver a viajar.'],
  ['clases', 'Reloj digital', 'Reloj con horas (0 a 23), minutos y segundos (0 a 59) privados.', 'Tic() avanza un segundo y acomoda minutos y horas; Mostrar() en formato hh:mm:ss.', 'Ponerlo en 23:59:58, hacer tres Tic() y mostrar que pasa a 00:00:01.'],
  ['clases', 'Libro en lectura', 'Libro con titulo, autor, paginas y paginaActual privados.', 'Leer(n) avanza sin pasar del total; PorcentajeLeido(); Terminado().', 'Leer en tres sesiones y mostrar el porcentaje después de cada una.'],
  ['clases', 'Mascota virtual', 'Mascota con nombre, hambre y energia (0 a 10) privados.', 'Comer() baja el hambre en 3; Jugar() gasta 2 de energía y suma 2 de hambre; Dormir() recupera toda la energía.', 'Simular un día (jugar, comer, jugar, dormir) y mostrar el estado al final.'],
  ['clases', 'Marcador de partido', 'Partido con local, visitante, golesLocal y golesVisitante privados.', 'GolLocal(), GolVisitante() y Resultado(), que devuelve "Gana X" o "Empate".', 'Cargar un partido 3 a 2 y mostrar el resultado.'],
  ['clases', 'Ascensor', 'Ascensor con pisoActual y pisoMaximo privados; el piso va de 0 a pisoMaximo.', 'Subir(), Bajar() e IrAlPiso(n) solo si el piso existe.', 'Ir al piso 7, intentar ir al 20 y bajar hasta planta baja con un while.'],
  ['clases', 'Tanque de agua', 'TanqueAgua con capacidad y litros privados.', 'Llenar(l) sin pasar la capacidad; Consumir(l); PorcentajeLleno(); si baja del 20 %, Consumir() avisa "Nivel bajo".', 'Consumir agua en varias tandas hasta que aparezca el aviso.'],
  ['clases', 'Post con likes', 'Post con descripcion y likes privados; los likes nunca son negativos.', 'DarLike(), QuitarLike() (no baja de 0) y Mostrar().', 'Dar tres likes, quitar cinco y mostrar que quedó en 0.'],
  ['clases', 'Televisor', 'Televisor con canal (1 a 99), volumen (0 a 50) y encendido privados.', 'CambiarCanal(n), SubirCanal() (después del 99 vuelve al 1) y Mute() que guarda el volumen anterior.', 'Probar el salto del 99 al 1 y el mute con su vuelta al volumen anterior.'],
  ['clases', 'Impresora', 'Impresora con hojas y tinta (porcentaje) privados.', 'Imprimir(paginas) gasta 1 hoja y 0,5 % de tinta por página; si no alcanza, imprime las que pueda y avisa cuántas faltaron. CargarHojas(n).', 'Imprimir más páginas que las hojas cargadas y mostrar el aviso.'],

  // ---------- Propiedades y validación (26-50) ----------
  ['propiedades', 'Usuario de la app', 'Usuario con las propiedades Nombre (no vacío), Email (con @) y Contrasena (8 caracteres o más), cada una con su campo privado.', 'CambiarContrasena(actual, nueva) solo si la actual coincide y la nueva es válida.', 'Asignar datos inválidos y mostrar que no se guardan; después cambiar la contraseña.'],
  ['propiedades', 'Empleado y sueldo', 'Empleado con Nombre, Sueldo (no menor a 300000) y Antiguedad (0 o más) como propiedades que validan.', 'AumentarSueldo(porcentaje) y la propiedad SueldoConAntiguedad (solo get) que suma 2 % por año.', 'Crear un empleado con 5 años, aumentarle 10 % y mostrar los dos sueldos.'],
  ['propiedades', 'Fecha válida', 'Fecha con Dia (1 a 31), Mes (1 a 12) y Anio como propiedades que validan.', 'EsBisiesto() y Mostrar() en formato dd/mm/aaaa.', 'Intentar el mes 13 y mostrar que no cambia; mostrar si 2024 y 2026 son bisiestos.'],
  ['propiedades', 'Red wifi', 'RedWifi con Nombre y Clave: la clave tiene 8 caracteres o más y al menos un número (char.IsDigit).', 'Conectar(clave) devuelve bool y cuenta los intentos fallidos; con 3 fallidos queda bloqueada.', 'Probar dos claves mal, una bien y mostrar el resultado; después bloquearla.'],
  ['propiedades', 'Producto con descuento', 'Producto con Nombre, Precio (> 0) y Descuento (0 a 50 %) como propiedades.', 'PrecioFinal (solo get, calculada) y AplicarOferta() que pone 20 % si no tenía descuento.', 'Mostrar el precio final antes y después de la oferta.'],
  ['propiedades', 'Persona y edad', 'Persona con Nombre, Dni (7 u 8 dígitos) y Edad (0 a 120).', 'EsMayorDeEdad (solo get) y CumplirAnios().', 'Crear una persona de 17, hacerla cumplir años y mostrar el cambio en EsMayorDeEdad.'],
  ['propiedades', 'Nota de examen', 'Examen con Materia y Nota (1 a 10) como propiedades.', 'Recuperar(nuevaNota) solo si la nota era menor a 6 y una sola vez; Condicion (solo get): "Aprobado" o "Desaprobado".', 'Recuperar un examen desaprobado y después intentar recuperarlo otra vez.'],
  ['propiedades', 'Paciente con fiebre', 'Paciente con Nombre y Temperatura (de 34 a 43) como propiedades.', 'TieneFiebre (solo get, 37,5 o más) y Medir(valor) que actualiza la temperatura.', 'Tomar tres mediciones y mostrar cuándo tuvo fiebre.'],
  ['propiedades', 'Película', 'Pelicula con Titulo, Duracion en minutos (> 0) y Calificacion (1 a 5 estrellas).', 'DuracionTexto (solo get, "2 h 15 min") y Calificar(estrellas).', 'Crear dos películas y mostrar su duración en texto y la calificación.'],
  ['propiedades', 'Vehículo y velocidad', 'Vehiculo con Patente (6 o 7 caracteres), VelocidadMaxima y Velocidad (de 0 a la máxima).', 'Acelerar(n) y Frenar(n) sin salir del rango.', 'Acelerar por encima de la máxima y mostrar que se queda en el tope.'],
  ['propiedades', 'Jugador de fútbol', 'Jugador con Nombre, Camiseta (1 a 99), Posicion ("arquero", "defensor", "mediocampista" o "delantero") y Goles.', 'HacerGol() y Mostrar() con todos los datos.', 'Intentar una posición inválida y la camiseta 100 y mostrar que no se guardan.'],
  ['propiedades', 'Turno médico', 'Turno con Paciente, Hora (8 a 20), Minutos (solo 0 o 30) y Confirmado.', 'Confirmar(), Cancelar() y HorarioTexto (solo get, "09:30").', 'Crear un turno, intentar ponerle 15 minutos y mostrarlo confirmado.'],
  ['propiedades', 'Habitación de hotel', 'Habitacion con Numero (> 0), Capacidad (1 a 4), PrecioPorNoche y Ocupada.', 'Reservar(personas) solo si está libre y entran; Liberar(); CalcularEstadia(noches).', 'Reservar para 5 personas (falla), para 2 y mostrar el costo de 3 noches.'],
  ['propiedades', 'Plan de streaming', 'Suscripcion con Usuario y Plan (solo "basico", "estandar" o "premium").', 'PrecioMensual y PantallasPermitidas (solo get, según el plan); CambiarPlan(plan).', 'Cambiar de plan dos veces y mostrar precio y pantallas en cada caso.'],
  ['propiedades', 'Correo electrónico', 'Correo con Remitente y Destinatario (los dos con @), Asunto (máximo 50 caracteres) y Cuerpo.', 'Enviar() solo si todo es válido, y marca Enviado en true.', 'Intentar enviar un correo sin asunto y después uno completo.'],
  ['propiedades', 'Billetera en dólares', 'Billetera con Pesos y Dolares (nunca negativos) y Cotizacion (> 0).', 'ComprarDolares(pesos), VenderDolares(usd) y TotalEnPesos (solo get).', 'Comprar, vender, intentar vender de más y mostrar el total en pesos.'],
  ['propiedades', 'Pizza a pedido', 'Pizza con Tamanio ("chica", "mediana" o "grande") y Ingredientes (0 a 5).', 'AgregarIngrediente(), QuitarIngrediente() y Precio (solo get: base según el tamaño + 800 por ingrediente).', 'Armar una pizza grande con 3 ingredientes y mostrar el precio.'],
  ['propiedades', 'Computadora', 'Computadora con Marca, Ram (solo 4, 8, 16 o 32), Almacenamiento (GB) y Usado.', 'InstalarPrograma(gb) solo si entra y EspacioLibre (solo get).', 'Instalar programas hasta que uno no entre y mostrar el espacio libre.'],
  ['propiedades', 'Entrada de cine', 'Entrada con Pelicula, Sala (1 a 8), Butaca (letra y número, por ejemplo "F12"), Precio y EsMenor.', 'PrecioFinal (solo get, 30 % menos para menores).', 'Crear una entrada de adulto y una de menor y mostrar los dos precios.'],
  ['propiedades', 'Tarea pendiente', 'Tarea con Titulo (no vacío), Prioridad (1 a 3) y Completada.', 'Completar(), SubirPrioridad() (máximo 3) y Mostrar() con [x] o [ ] adelante.', 'Crear tres tareas, completar una y mostrarlas todas.'],
  ['propiedades', 'Planta', 'Planta con Nombre, Altura (cm) y Agua (0 a 100).', 'Regar(cantidad), PasarDia() (baja 20 de agua y crece 1 cm solo si el agua está arriba de 30) y EstaSeca (solo get).', 'Simular cinco días regando una sola vez y mostrar la altura final.'],
  ['propiedades', 'Batería portátil', 'Powerbank con Capacidad (mAh) y Carga (de 0 a la capacidad).', 'CargarDispositivo(mAh) entrega lo que tenga, Recargar() la llena y Porcentaje (solo get).', 'Cargar dos dispositivos hasta vaciarla y mostrar cuánto entregó cada vez.'],
  ['propiedades', 'Paquete para enviar', 'Paquete con Destinatario, Peso (0,1 a 30 kg) y Express (bool).', 'CostoEnvio (solo get: 1500 por kg, el doble si es express) y CambiarDestino(nombre).', 'Crear un paquete común y uno express del mismo peso y comparar el costo.'],
  ['propiedades', 'Socio del gimnasio', 'Socio con Nombre, CuotaPaga y DiasPorSemana (1 a 6).', 'PagarCuota(), Ingresar() solo con la cuota paga (cuenta los ingresos) y PrecioCuota (solo get, según los días).', 'Intentar ingresar sin pagar, pagar e ingresar dos veces.'],
  ['propiedades', 'Bicicleta', 'Bicicleta con Rodado (12, 16, 20, 26 o 29), Cambios (1 a 21) y CambioActual.', 'SubirCambio() y BajarCambio() sin salir del rango; EsInfantil (solo get, rodado 20 o menos).', 'Subir cambios hasta el tope y mostrar si es infantil.'],
];

const NEGRAS = [
  // ---------- Constructores y static (51-75) ----------
  ['constructores', 'Cuenta bancaria completa', 'CuentaBancaria con Numero automático (static), Titular y Saldo. Tres constructores encadenados con this: (), (titular) y (titular, saldoInicial).', 'Depositar, Extraer y Transferir(CuentaBancaria destino, monto), sin dejar saldo negativo.', 'Crear una cuenta con cada constructor, transferir y mostrar número y saldo de las tres.'],
  ['constructores', 'Ids automáticos', 'Producto con Id asignado por un contador static y la propiedad static TotalCreados. Constructores (nombre) y (nombre, precio) encadenados.', 'static MostrarTotal() y Mostrar() de cada producto.', 'Crear cinco productos y mostrar sus ids y el total.'],
  ['constructores', 'Hora con constructores', 'Hora con constructores Hora(), Hora(h), Hora(h, m) y Hora(h, m, s), todos encadenados con this al último, que valida los rangos.', 'SumarMinutos(n) acomoda las horas (pasa de 23 a 0) y Mostrar() en hh:mm:ss.', 'Crear una hora con cada constructor y sumarle 90 minutos a una de 23:00.'],
  ['constructores', 'Fracciones', 'Fraccion con Numerador y Denominador (distinto de 0). Constructores Fraccion(n) (denominador 1) y Fraccion(n, d).', 'Sumar(Fraccion otra) devuelve una nueva Fraccion; Simplificar() usa el MCD; Mostrar() como "3/4".', 'Sumar 1/2 + 1/4, simplificar y mostrar 3/4.'],
  ['constructores', 'Punto en el plano', 'Punto con X e Y. Constructor vacío (0, 0) encadenado con this al que recibe los dos valores.', 'DistanciaA(Punto otro) con Math.Sqrt, Mover(dx, dy) y EstaEnElOrigen().', 'Crear tres puntos y mostrar cuál está más lejos del origen.'],
  ['constructores', 'Fila del banco', 'Ticket con un static ultimoNumero. Ticket(nombre) toma el número siguiente y Ticket(nombre, prioridad) se encadena con this.', 'static ProximoNumero() muestra el que sigue sin crearlo; Mostrar() con número y prioridad.', 'Sacar cuatro tickets (uno con prioridad) y mostrar cuál es el próximo número.'],
  ['constructores', 'Configuración del juego', 'ConfiguracionJuego con Volumen, Dificultad, Idioma y const VOLUMEN_MAX = 100. El constructor vacío se encadena con this usando 50, "normal" y "es".', 'Restablecer() vuelve a los valores por defecto y CambiarVolumen(n) respeta el máximo.', 'Crear una por defecto y otra personalizada; cambiar y restablecer.'],
  ['constructores', 'Mejor puntaje global', 'Jugador con nombre y puntos, y los static CantidadJugadores y MejorPuntaje compartidos por todos.', 'SumarPuntos(n) actualiza MejorPuntaje si algún jugador lo supera.', 'Crear tres jugadores, sumarles puntos y mostrar el mejor puntaje global.'],
  ['constructores', 'Conversor de temperaturas', 'Clase static Conversor con CelsiusAFahrenheit, FahrenheitACelsius y CelsiusAKelvin. Medicion con constructores (valor) en Celsius y (valor, escala).', 'Medicion.EnCelsius() usa el Conversor según la escala.', 'Menú con switch en un while para elegir la conversión hasta salir.'],
  ['constructores', 'Calculadora con historial', 'Calculadora con marca, cantidadOperaciones y ultimoResultado. Constructores Calculadora() ("Genérica") y Calculadora(marca).', 'Sumar, Restar, Multiplicar y Dividir (dividir por 0 avisa y devuelve 0); cada una suma al contador.', 'Menú con switch en un while; al salir, mostrar cuántas operaciones hubo.'],
  ['constructores', 'Cuadrados y rectángulos', 'Rectangulo con Rectangulo(lado) encadenado con this a Rectangulo(base, altura) y un static que cuenta cuántos cuadrados se crearon.', 'Escalar(factor) y EsMasGrandeQue(Rectangulo otro).', 'Crear dos cuadrados y un rectángulo, compararlos y mostrar el contador.'],
  ['constructores', 'Fecha completa', 'Fecha(dia, mes, anio) que valida los días de cada mes (con bisiestos) y Fecha() que toma la fecha de hoy con DateTime.Now.', 'DiaSiguiente() (pasa de mes y de año) y EsAnterior(Fecha otra).', 'Mostrar el día siguiente al 28/02/2024 y al 31/12/2026.'],
  ['constructores', 'Carnet de socio', 'Socio con NroCarnet automático con formato "S-0001" (contador static + ToString("D4")). Constructores Socio(nombre) y Socio(nombre, categoria), con "activo" por defecto.', 'CambiarCategoria(c) acepta solo "activo", "vitalicio" o "cadete".', 'Crear tres socios y mostrar sus carnets y categorías.'],
  ['constructores', 'Colores RGB', 'Color con R, G y B (0 a 255). Constructores Color() (negro), Color(gris) (el mismo valor en los tres) y Color(r, g, b), encadenados con this.', 'Hex() devuelve "#FF9C00" usando ToString("X2") y Aclarar(n) sin pasar de 255.', 'Crear un color con cada constructor y mostrar su código hexadecimal.'],
  ['constructores', 'Dados', 'Dado con Caras (6 por defecto, o el valor de Dado(caras)), un Random static compartido y el static TotalTiradas.', 'Tirar() devuelve un número de 1 a Caras y lo guarda en UltimoValor.', 'Tirar dos dados diez veces y contar cuántas veces salió doble.'],
  ['constructores', 'Username automático', 'Usuario(nombre, email) arma el Username con el nombre en minúsculas más un número static; Usuario(nombre, email, username) usa el recibido si no está vacío.', 'Mostrar() con @username y un static que cuenta los usuarios creados.', 'Crear tres usuarios (uno con username propio) y mostrarlos.'],
  ['constructores', 'Temporizador', 'Temporizador con constructores Temporizador(segundos) y Temporizador(minutos, segundos) encadenados con this.', 'Descontar() baja un segundo, Terminado() y Mostrar() como mm:ss.', 'Con un while, descontar hasta 0 y mostrar el tiempo cada 10 segundos.'],
  ['constructores', 'Precio con IVA', 'Producto con const IVA = 0.21 y un static descuentoGeneral que se cambia para todos con un método static. Constructores (nombre, precioSinIva) y (nombre).', 'PrecioFinal() aplica el IVA y después el descuento general.', 'Mostrar tres precios, cambiar el descuento general y volver a mostrarlos.'],
  ['constructores', 'Vuelo', 'Vuelo con Codigo, Capacidad y Vendidos. Vuelo(codigo) tiene 180 asientos y se encadena con this a Vuelo(codigo, capacidad).', 'VenderPasajes(n) solo si quedan, PorcentajeOcupado() y un static TotalPasajerosDelDia.', 'Vender pasajes en dos vuelos hasta llenar uno y mostrar el total del día.'],
  ['constructores', 'Cajero de billetes', 'Cajero con la cantidad de billetes de 1000, 2000 y 10000. El constructor vacío carga 100 de cada uno.', 'Extraer(monto) arma el monto con la menor cantidad de billetes (empezando por los grandes) o avisa si no se puede.', 'Extraer 23000 y mostrar cuántos billetes de cada tipo entregó y cuántos quedan.'],
  ['constructores', 'Visitas de páginas', 'Pagina con Url, Titulo y Visitas, y un static TotalVisitasDelSitio. Constructores Pagina(url) (título "Sin título") y Pagina(url, titulo).', 'Visitar() suma a la página y al total del sitio.', 'Visitar dos páginas varias veces y mostrar cuál tiene más visitas y el total.'],
  ['constructores', 'Libros con ISBN', 'Libro con Isbn (13 dígitos), Titulo y Autor. Constructores Libro(isbn, titulo) ("Anónimo" como autor) y Libro(isbn, titulo, autor).', 'Prestar() y Devolver() con un static LibrosPrestados; no se presta un libro ya prestado.', 'Prestar dos libros, intentar prestar uno otra vez y mostrar el contador.'],
  ['constructores', 'Partida de truco', 'Partida con dos jugadores. Partida(j1, j2) se juega a 30 y se encadena con this a Partida(j1, j2, puntosParaGanar), que acepta solo 15 o 30.', 'Sumar(jugador, puntos) y Ganador(), que devuelve el nombre o "" si nadie llegó.', 'Simular una partida a 15 sumando puntos hasta que haya ganador.'],
  ['constructores', 'Pedidos con número', 'Pedido con Numero automático (static). Pedido(cliente) es para retirar; Pedido(cliente, direccion) suma el static CostoEnvio.', 'AgregarItem(precio, cantidad) y Total() con el envío si corresponde.', 'Crear un pedido para retirar y uno con envío y mostrar los totales.'],
  ['constructores', 'Ascensor con peso máximo', 'Ascensor con const PESO_MAXIMO = 600. Constructores Ascensor(pisos) y Ascensor(pisos, pesoMaximo) encadenados con this.', 'Entrar(kg) solo si no supera el máximo, Salir(kg) e IrAlPiso(n) solo si el piso existe.', 'Subir personas hasta que una no entre, viajar y bajar a todos.'],

  // ---------- Objetos que colaboran (76-100) ----------
  ['colaboracion', 'Cliente con cuenta', 'Cliente (nombre, dni) que tiene un objeto CuentaBancaria como atributo y lo crea en su constructor.', 'Cliente.Pagar(monto) usa la cuenta; Cliente.Mostrar() incluye el saldo.', 'Crear dos clientes, que uno le pague al otro y mostrar los dos.'],
  ['colaboracion', 'Auto con motor', 'Motor (cilindrada, encendido) y Auto (patente, Motor).', 'Auto.Arrancar() enciende el motor; Acelerar() solo funciona con el motor encendido.', 'Intentar acelerar con el motor apagado, arrancar y acelerar.'],
  ['colaboracion', 'Alumno y materias', 'Materia (nombre, nota) y Alumno con un array de 5 materias.', 'AgregarMateria(Materia m) en el primer lugar libre, Promedio() y MateriaConMejorNota().', 'Cargar cuatro materias y mostrar el promedio y la mejor.'],
  ['colaboracion', 'Carrito de compras', 'Producto (nombre, precio) y Carrito con una List<Producto>.', 'Agregar, Quitar(nombre), CantidadItems() y Total() con 10 % de descuento si supera 50000.', 'Agregar productos, quitar uno y mostrar el total con y sin descuento.'],
  ['colaboracion', 'Préstamo de libros', 'Libro (titulo, prestado) y Socio (nombre y hasta 3 libros en la mano).', 'Socio.PedirPrestado(Libro libro) solo si el libro está libre y el socio tiene menos de 3; Socio.Devolver(libro).', 'Que dos socios se peleen por el mismo libro y uno llegue al límite de 3.'],
  ['colaboracion', 'Playlist', 'Cancion (titulo, artista, duracionSegundos) y Playlist con una List<Cancion>.', 'Agregar, DuracionTotal() como "mm:ss" y CancionMasLarga().', 'Armar una playlist de cinco canciones y mostrar la duración total y la más larga.'],
  ['colaboracion', 'Pelea por turnos', 'Personaje (nombre, vida, fuerza).', 'Atacar(Personaje rival) le resta vida al rival según la fuerza; EstaVivo().', 'Un while que alterna turnos hasta que uno quede en 0 y muestre al ganador.'],
  ['colaboracion', 'Equipo de fútbol', 'Jugador (nombre, goles) y Equipo con una List<Jugador> de hasta 11.', 'Fichar(Jugador j) sin pasar de 11 ni repetir nombre, Goleador() y GolesTotales().', 'Fichar jugadores, cargar goles y mostrar al goleador.'],
  ['colaboracion', 'Vacunas de mascotas', 'Mascota (nombre, especie) con una List<string> de vacunas, y Veterinario (nombre).', 'Veterinario.Vacunar(Mascota m, string vacuna) no permite repetir una vacuna; Mascota.MostrarLibreta().', 'Vacunar a dos mascotas, intentar repetir una vacuna y mostrar las libretas.'],
  ['colaboracion', 'Agenda de contactos', 'Contacto (nombre, telefono) y Agenda con una List<Contacto>.', 'Agregar (sin repetir teléfono), Buscar(nombre), Eliminar(nombre) y Listar().', 'Menú con switch: agregar, buscar, eliminar y listar hasta elegir salir.'],
  ['colaboracion', 'Mini torneo', 'Equipo (nombre, puntos) y Partido(Equipo local, Equipo visitante).', 'Partido.Jugar(golesLocal, golesVisitante) suma 3, 1 o 0 puntos a cada equipo.', 'Tres equipos, tres partidos y mostrar la tabla de puntos.'],
  ['colaboracion', 'Heladera con vencimientos', 'Alimento (nombre, diasParaVencer) y Heladera con un array de 10 lugares.', 'Guardar(Alimento a) si hay lugar, PasarDia() descuenta un día a todos y SacarVencidos() los quita y los muestra.', 'Guardar cinco alimentos, pasar tres días y sacar los vencidos.'],
  ['colaboracion', 'Persona con dos tarjetas', 'Tarjeta (banco, limite, gastado) y Persona con dos tarjetas.', 'Persona.Pagar(monto) usa la primera tarjeta con límite disponible; si ninguna alcanza, avisa.', 'Hacer pagos hasta llenar la primera tarjeta y ver que pasa a la segunda.'],
  ['colaboracion', 'Asistencia del curso', 'Alumno (nombre, presente) y Curso con una List<Alumno>.', 'TomarAsistencia() pregunta por consola alumno por alumno, PorcentajePresentes() y Ausentes().', 'Tomar asistencia a cinco alumnos y mostrar el porcentaje y los ausentes.'],
  ['colaboracion', 'Estacionamiento', 'Auto (patente, horaEntrada) y Estacionamiento con un array de 20 lugares.', 'Ingresar(Auto a) en el primer lugar libre, Retirar(patente, horaSalida) cobra por hora y LugaresLibres().', 'Ingresar tres autos, retirar uno y mostrar el cobro y los lugares libres.'],
  ['colaboracion', 'Mesa del restaurante', 'Plato (nombre, precio, vegetariano) y Mesa con una List<Plato> pedidos.', 'Pedir(Plato p), Cuenta(bool conPropina) (10 % de propina) y PedidosVegetarianos().', 'Pedir cuatro platos y mostrar la cuenta con y sin propina.'],
  ['colaboracion', 'Taxi y viajes', 'Taxi (chofer, recaudacion) y Viaje (origen, destino, km).', 'Taxi.Hacer(Viaje v) cobra la bajada de bandera más un precio por km y lo suma a la recaudación.', 'Hacer tres viajes y mostrar el viaje más caro y la recaudación.'],
  ['colaboracion', 'Post con comentarios', 'Comentario (autor, texto) y Post (descripcion, likes y una List<Comentario>).', 'Comentar(autor, texto) (no vacío, máximo 100 caracteres), CantidadComentarios() y Mostrar() con los comentarios.', 'Comentar tres veces (una inválida) y mostrar el post.'],
  ['colaboracion', 'Hotel con habitaciones', 'Habitacion (numero, capacidad, ocupada) y Hotel con un array de 10 habitaciones.', 'Hotel.Reservar(personas) busca la primera libre donde entren, Liberar(numero) y PorcentajeOcupacion().', 'Hacer cuatro reservas, liberar una y mostrar la ocupación.'],
  ['colaboracion', 'Caja registradora', 'Caja (abierta, efectivo) y Venta (producto, monto).', 'Abrir(montoInicial), Registrar(Venta v) solo con la caja abierta y Cerrar(), que muestra el total vendido y la cantidad de ventas.', 'Intentar vender con la caja cerrada, abrirla, vender y cerrarla.'],
  ['colaboracion', 'Ta-te-ti', 'Tablero con una matriz char[3, 3].', 'Marcar(fila, col, ficha) solo si está libre, HayGanador(ficha) y Lleno().', 'Partida de dos jugadores por consola hasta que haya ganador o empate.'],
  ['colaboracion', 'Banco con varias cuentas', 'CuentaBancaria (numero, titular, saldo) y Banco con una List<CuentaBancaria>.', 'AbrirCuenta(titular), BuscarCuenta(numero), Transferir(numOrigen, numDestino, monto) y TotalDepositado().', 'Menú con switch para abrir cuentas, depositar, transferir y ver el total.'],
  ['colaboracion', 'Álbum de figuritas', 'Album con 50 lugares (bool[]) y un contador de repetidas por número.', 'Pegar(numero) (si ya está, va a repetidas), PorcentajeCompleto() e Intercambiar(Album otro), que le da al otro las repetidas que le faltan.', 'Pegar figuritas al azar con Random en dos álbumes e intercambiar.'],
  ['colaboracion', 'Elección del centro de estudiantes', 'ListaElectoral (nombre, votos) y Eleccion con tres listas y los votos en blanco.', 'Votar(nombreLista), VotarEnBlanco(), Ganadora() y Porcentajes().', 'Votar por consola hasta escribir "fin" y mostrar los resultados.'],
  ['colaboracion', 'Cajero con PIN', 'Tarjeta (numero, pin, intentos, bloqueada) y Cajero que recibe una Tarjeta y una CuentaBancaria.', 'Ingresar(pin) bloquea la tarjeta al tercer error; Extraer(monto) solo con la sesión iniciada.', 'Menú con switch: ingresar el PIN, consultar el saldo, extraer y salir.'],
];

const toCards = (rows, categoria, offset) =>
  rows.map(([seccion, titulo, clase, metodos, program], i) => ({
    id: `1b-${offset + i + 1}`,
    numero: offset + i + 1,
    categoria,
    seccion,
    titulo,
    clase,
    metodos,
    program,
  }));

export const POO_1B_SECTIONS = {
  blancas: [
    { id: 'clases', title: 'Atributos y métodos', hint: '1–25' },
    { id: 'propiedades', title: 'Propiedades y validación', hint: '26–50' },
  ],
  negras: [
    { id: 'constructores', title: 'Constructores y static', hint: '51–75' },
    { id: 'colaboracion', title: 'Objetos que colaboran', hint: '76–100' },
  ],
};

export const POO_1B_CARDS = [
  ...toCards(BLANCAS, 'blancas', 0),
  ...toCards(NEGRAS, 'negras', BLANCAS.length),
];

// ---------- Teoría (100) ----------

const S = {
  csharp: 'Repaso de C#',
  clases: 'Clases y objetos',
  encapsulamiento: 'Encapsulamiento',
  constructores: 'Constructores',
  metodos: 'Métodos y static',
  referencias: 'Objetos en memoria',
};

const Q = [
  // ---------- Repaso de C# (20) ----------
  ['csharp', '¿Qué es C# y con qué se ejecuta un programa de consola?', 'Un lenguaje orientado a objetos de Microsoft. Se compila y se ejecuta con .NET: dotnet run.'],
  ['csharp', '¿Qué comando crea un proyecto de consola en .NET?', 'dotnet new console -n NombreProyecto. Después, dentro de la carpeta, dotnet run lo ejecuta.'],
  ['csharp', '¿Qué hacen Console.WriteLine y Console.ReadLine?', 'WriteLine muestra texto y salta de línea; ReadLine lee lo que escribe el usuario y lo devuelve como string.'],
  ['csharp', '¿Por qué hay que convertir lo que devuelve Console.ReadLine para hacer cuentas?', 'Porque siempre devuelve un string. Con int.Parse o double.Parse se pasa a número.'],
  ['csharp', '¿Qué diferencia hay entre int, double, string y bool?', 'int guarda enteros, double números con decimales, string texto y bool true o false.'],
  ['csharp', '¿Qué es la interpolación de strings?', 'Armar un texto con variables adentro usando $ adelante: $"Hola {nombre}, tenés {edad} años".'],
  ['csharp', '¿Qué diferencia hay entre = y ==?', '= asigna un valor a una variable; == compara dos valores y devuelve un bool.'],
  ['csharp', '¿Qué hacen los operadores && y ||?', '&& (y) da true si las dos condiciones son verdaderas; || (o) da true si al menos una lo es.'],
  ['csharp', '¿Para qué sirve el operador %?', 'Devuelve el resto de una división: 7 % 2 da 1. Sirve, por ejemplo, para saber si un número es par.'],
  ['csharp', '¿Cuándo conviene usar switch en vez de varios if?', 'Cuando se compara una misma variable contra varios valores fijos, como las opciones de un menú.'],
  ['csharp', '¿Qué diferencia hay entre while y do-while?', 'while revisa la condición antes de entrar y puede no ejecutarse nunca; do-while se ejecuta al menos una vez y revisa al final.'],
  ['csharp', '¿Cuándo se usa un for?', 'Cuando se sabe cuántas vueltas dar: for (int i = 0; i < 10; i++).'],
  ['csharp', '¿Qué es un array?', 'Una colección de tamaño fijo de elementos del mismo tipo: int[] notas = new int[5]. Los índices empiezan en 0.'],
  ['csharp', '¿Qué es var?', 'Una forma de declarar dejando que el compilador deduzca el tipo por el valor: var total = 0 es un int. Sigue siendo tipado.'],
  ['csharp', '¿Qué pasa si se divide un int por otro int?', 'El resultado es entero y se pierde la parte decimal: 7 / 2 da 3. Para obtener 3.5 hay que usar double.'],
  ['csharp', '¿Qué hace int.TryParse?', 'Intenta convertir un texto a int sin cortar el programa: devuelve true o false y deja el número en una variable out.'],
  ['csharp', '¿Qué es un método?', 'Un bloque de código con nombre que hace una tarea; puede recibir parámetros y devolver un valor.'],
  ['csharp', '¿Qué significa void?', 'Que el método no devuelve ningún valor: solo hace algo, como mostrar o modificar datos.'],
  ['csharp', '¿Qué es el ámbito (scope) de una variable?', 'La parte del código donde la variable existe. Una variable declarada dentro de un if o de un for no se puede usar afuera.'],
  ['csharp', '¿Cómo se escribe un comentario en C#?', 'Con // para una línea o con /* ... */ para varias. El compilador los ignora.'],

  // ---------- Clases y objetos (20) ----------
  ['clases', '¿Qué es la Programación Orientada a Objetos?', 'Una forma de programar que organiza el código en clases que juntan datos (atributos) y comportamiento (métodos), modelando cosas del mundo real.'],
  ['clases', '¿Qué es una clase?', 'El molde o plano que define qué datos y qué comportamiento van a tener los objetos: class CuentaBancaria { ... }.'],
  ['clases', '¿Qué es un objeto?', 'Una instancia concreta de una clase, con sus propios valores: new CuentaBancaria("Ana", 1000).'],
  ['clases', '¿Qué es instanciar?', 'Crear un objeto a partir de una clase con new. Se reserva memoria y se ejecuta el constructor.'],
  ['clases', '¿Qué es un atributo?', 'Una variable que pertenece a la clase y guarda el estado de cada objeto, como el saldo de una cuenta.'],
  ['clases', '¿Qué es un método de instancia?', 'Una función de la clase que trabaja con los datos de un objeto en particular: cuenta.Depositar(500).'],
  ['clases', '¿Qué es el estado de un objeto?', 'Los valores de sus atributos en un momento dado. Los métodos lo van cambiando.'],
  ['clases', '¿Qué es el comportamiento de un objeto?', 'Lo que el objeto puede hacer, definido por sus métodos: Depositar, Extraer, Mostrar.'],
  ['clases', '¿Pueden dos objetos de la misma clase tener valores distintos?', 'Sí. Comparten la estructura, pero cada uno guarda sus propios valores en los atributos.'],
  ['clases', '¿Qué es abstraer al diseñar una clase?', 'Quedarse solo con los datos y las acciones que importan para el problema: a una CuentaBancaria no le hace falta el color de ojos del titular.'],
  ['clases', '¿Cómo se nombran las clases, los métodos y las variables en C#?', 'Clases, métodos y propiedades en PascalCase (CuentaBancaria, Depositar); variables y parámetros en camelCase (saldoInicial).'],
  ['clases', '¿Dónde conviene escribir cada clase?', 'En su propio archivo .cs con el mismo nombre (CuentaBancaria.cs), y usarla desde Program.cs.'],
  ['clases', '¿Para qué sirve Program.cs en un proyecto de consola?', 'Es el punto de entrada del programa: ahí se crean los objetos y se prueban sus métodos.'],
  ['clases', '¿Qué es un diagrama de clases?', 'Un dibujo UML con una caja por clase que muestra el nombre, los atributos y los métodos; + es público y - es privado.'],
  ['clases', '¿Cómo se llama a un método de un objeto?', 'Con el punto: objeto.Metodo(argumentos), por ejemplo lampara.Encender().'],
  ['clases', '¿Qué diferencia hay entre parámetro y argumento?', 'El parámetro es la variable en la definición del método (monto); el argumento es el valor que se pasa al llamarlo (500).'],
  ['clases', '¿Qué hace return?', 'Termina el método y devuelve un valor a quien lo llamó. El tipo tiene que coincidir con el declarado.'],
  ['clases', '¿Para qué sirve un método que devuelve bool?', 'Para preguntarle algo al objeto, como cuenta.PuedeExtraer(500), y usar la respuesta en un if.'],
  ['clases', '¿Qué diferencia hay entre un método que modifica y uno que consulta?', 'El que modifica cambia el estado del objeto (Depositar); el que consulta solo devuelve información sin cambiar nada (ConsultarSaldo).'],
  ['clases', '¿Qué tiene que hacer un método Mostrar()?', 'Mostrar por consola los datos del objeto en un formato claro, sin modificarlo.'],

  // ---------- Encapsulamiento (20) ----------
  ['encapsulamiento', '¿Qué es el encapsulamiento?', 'Proteger los datos de un objeto haciéndolos privados y permitir cambiarlos solo con métodos o propiedades que validan.'],
  ['encapsulamiento', '¿Qué significa private?', 'Que el miembro solo se puede usar dentro de la misma clase; desde Program.cs no se puede tocar.'],
  ['encapsulamiento', '¿Qué significa public?', 'Que el miembro se puede usar desde cualquier parte del programa.'],
  ['encapsulamiento', '¿Qué modificador tiene un atributo si no se escribe ninguno?', 'private: es el modificador por defecto de los miembros de una clase.'],
  ['encapsulamiento', '¿Por qué el saldo de una cuenta no debería ser público?', 'Porque cualquiera podría escribir cuenta.saldo = -5000. Si es privado, solo cambia con Depositar y Extraer, que validan.'],
  ['encapsulamiento', '¿Qué es un getter?', 'Un método, o la parte get de una propiedad, que devuelve el valor de un atributo privado.'],
  ['encapsulamiento', '¿Qué es un setter?', 'Un método, o la parte set de una propiedad, que cambia el valor de un atributo privado y puede validarlo antes.'],
  ['encapsulamiento', '¿Qué es una propiedad en C#?', 'Un miembro con get y set que se usa como una variable pero por dentro ejecuta código: public int Edad { get; set; }.'],
  ['encapsulamiento', '¿Qué es value dentro de un set?', 'La palabra clave que representa el valor que se está intentando asignar a la propiedad.'],
  ['encapsulamiento', '¿Qué es una propiedad autoimplementada?', 'Una propiedad { get; set; } sin código: C# crea solo el campo privado. No permite validar.'],
  ['encapsulamiento', '¿Cómo se valida dentro de una propiedad?', 'Con un campo privado y un set que revisa value: if (value >= 0) saldo = value; si no cumple, no se asigna.'],
  ['encapsulamiento', '¿Cómo se hace una propiedad de solo lectura?', 'Dejando solo el get, o usando private set: se puede leer desde afuera pero no asignar.'],
  ['encapsulamiento', '¿Qué es private set?', 'Una propiedad que se puede leer desde cualquier lado, pero que solo la propia clase puede cambiar.'],
  ['encapsulamiento', '¿Qué es una propiedad calculada?', 'Una propiedad con solo get que calcula su valor a partir de otros datos: public double Area => Base * Altura;'],
  ['encapsulamiento', '¿Qué diferencia hay entre un campo y una propiedad?', 'El campo guarda el dato (private int saldo); la propiedad es el acceso controlado a ese dato (public int Saldo { get; set; }).'],
  ['encapsulamiento', '¿Cómo se suelen nombrar un campo privado y su propiedad?', 'El campo en camelCase (saldo o _saldo) y la propiedad en PascalCase (Saldo).'],
  ['encapsulamiento', '¿Qué pasa si se usa un atributo private desde Program.cs?', 'Error de compilación: el miembro no es accesible por su nivel de protección.'],
  ['encapsulamiento', '¿Por qué es mejor un método Extraer(monto) que un setter de Saldo?', 'Porque representa la acción real y valida la regla completa (que alcance el saldo), en vez de dejar asignar cualquier número.'],
  ['encapsulamiento', '¿Qué es una regla que el objeto siempre tiene que cumplir?', 'Una invariante, como "el saldo nunca es negativo". El encapsulamiento se encarga de que nadie la rompa desde afuera.'],
  ['encapsulamiento', '¿Encapsular es lo mismo que ocultar todo?', 'No. Se ocultan los datos internos y se muestra lo necesario para usar el objeto de forma segura.'],

  // ---------- Constructores (15) ----------
  ['constructores', '¿Qué es un constructor?', 'Un método especial con el nombre de la clase y sin tipo de retorno que se ejecuta al hacer new para inicializar el objeto.'],
  ['constructores', '¿Qué es el constructor por defecto?', 'El constructor sin parámetros. Si la clase no tiene ninguno, C# crea uno vacío automáticamente.'],
  ['constructores', '¿Qué pasa con el constructor vacío si se escribe uno con parámetros?', 'Deja de existir. Si también se quiere poder hacer new Clase(), hay que escribirlo.'],
  ['constructores', '¿Qué es sobrecargar constructores?', 'Tener varios constructores con distinta cantidad o tipo de parámetros para crear objetos de distintas formas.'],
  ['constructores', '¿Qué es encadenar constructores con this?', 'Que un constructor llame a otro de la misma clase: public Cuenta(string titular) : this(titular, 0) { }.'],
  ['constructores', '¿Para qué sirve encadenar constructores?', 'Para no repetir código: la inicialización y las validaciones quedan escritas en un solo constructor.'],
  ['constructores', '¿Qué es this?', 'Una referencia al objeto actual. En this.saldo = saldo distingue el atributo del parámetro que se llama igual.'],
  ['constructores', '¿Qué valor tiene un atributo si el constructor no lo inicializa?', 'Su valor por defecto: 0 para números, false para bool y null para string y objetos.'],
  ['constructores', '¿Puede un constructor validar los datos que recibe?', 'Sí: puede revisar los parámetros y usar un valor seguro (o avisar) si son inválidos, como un saldo inicial negativo.'],
  ['constructores', '¿Puede un constructor ser private?', 'Sí. Así nadie puede hacer new desde afuera; se usa en casos especiales, por ejemplo con métodos static que crean los objetos.'],
  ['constructores', '¿Qué es un inicializador de objeto?', 'Asignar propiedades públicas al crear el objeto: new Producto { Nombre = "Yerba", Precio = 3500 }.'],
  ['constructores', '¿En qué orden se ejecuta un constructor encadenado con this?', 'Primero el constructor llamado con this(...) y después el cuerpo del que hizo la llamada.'],
  ['constructores', '¿Un constructor puede llamar a métodos de la clase?', 'Sí, por ejemplo para validar o para asignar usando el set de las propiedades.'],
  ['constructores', '¿Qué es un parámetro opcional?', 'Un parámetro con valor por defecto: public Cuenta(string titular, double saldo = 0). Puede reemplazar alguna sobrecarga.'],
  ['constructores', '¿Por qué conviene que el constructor deje el objeto en un estado válido?', 'Para que ningún objeto empiece roto (sin titular o con saldo negativo) y no haya que acordarse de completarlo después.'],

  // ---------- Métodos y static (15) ----------
  ['metodos', '¿Qué es la sobrecarga de métodos?', 'Tener varios métodos con el mismo nombre y distintos parámetros: Depositar(double) y Depositar(double, string motivo).'],
  ['metodos', '¿Qué es la firma de un método?', 'Su nombre más la cantidad, el tipo y el orden de los parámetros. El tipo de retorno no cuenta para la sobrecarga.'],
  ['metodos', '¿Qué significa static?', 'Que el miembro pertenece a la clase y no a cada objeto: se comparte entre todos y se usa como NombreClase.Miembro.'],
  ['metodos', '¿Para qué sirve un atributo static como contador?', 'Para contar cuántos objetos se crearon o para generar ids automáticos: cada constructor hace contador++.'],
  ['metodos', '¿Un método static puede usar los atributos de un objeto?', 'No directamente, porque no tiene un objeto (this) asociado. Solo usa miembros static o lo que recibe por parámetro.'],
  ['metodos', '¿Qué es una clase static?', 'Una clase que no se puede instanciar y que solo tiene miembros static, como Math o una clase Conversor.'],
  ['metodos', 'Nombrá métodos static que vengan con .NET.', 'Math.Sqrt(16), Math.Max(a, b), int.Parse("5") y Console.WriteLine("Hola").'],
  ['metodos', '¿Qué es const?', 'Una constante que se fija al compilar y no puede cambiar: const double IVA = 0.21; se usa como si fuera static.'],
  ['metodos', '¿Qué diferencia hay entre const y readonly?', 'const se fija al compilar; readonly se puede asignar en la declaración o en el constructor y después ya no cambia.'],
  ['metodos', '¿Un método puede recibir otro objeto como parámetro?', 'Sí: cuenta.Transferir(otraCuenta, 500) recibe la otra cuenta y puede llamar a sus métodos.'],
  ['metodos', '¿Cómo hace un método para devolver más de un valor?', 'Devolviendo un objeto, una tupla (int, string) o usando parámetros out.'],
  ['metodos', '¿Para qué sirve un método privado?', 'Para tareas internas que usa la propia clase, como una validación que comparten varios métodos públicos.'],
  ['metodos', '¿Qué es la recursividad?', 'Que un método se llame a sí mismo, con un caso base que corta la repetición, como en el cálculo del factorial.'],
  ['metodos', '¿Cómo se generan números al azar en C#?', 'Con Random: var r = new Random(); r.Next(1, 7) da un número del 1 al 6.'],
  ['metodos', '¿Por qué conviene que un método haga una sola cosa?', 'Es más fácil de entender, de probar y de reutilizar. Si hace demasiado, conviene dividirlo.'],

  // ---------- Objetos en memoria (10) ----------
  ['referencias', '¿Qué guarda una variable de tipo objeto?', 'Una referencia: la dirección del objeto en memoria, no el objeto en sí.'],
  ['referencias', '¿Qué pasa al hacer Cuenta b = a; con dos objetos?', 'Las dos variables apuntan al mismo objeto: si se deposita con b, el saldo de a también cambia.'],
  ['referencias', '¿Qué diferencia hay entre tipos por valor y por referencia?', 'Los tipos por valor (int, double, bool) copian el dato; los por referencia (clases, arrays) copian la referencia al mismo objeto.'],
  ['referencias', '¿Qué es null?', 'El valor de una referencia que no apunta a ningún objeto.'],
  ['referencias', '¿Qué es un NullReferenceException?', 'El error que aparece al usar un método o un atributo de una variable que vale null.'],
  ['referencias', '¿Cómo se evita un NullReferenceException?', 'Creando los objetos en el constructor y revisando if (obj != null) antes de usarlos, o con el operador ?.'],
  ['referencias', '¿Qué compara == entre dos objetos de una clase?', 'Si son el mismo objeto en memoria (la misma referencia), no si tienen los mismos datos.'],
  ['referencias', '¿Qué es el recolector de basura (garbage collector)?', 'El mecanismo de .NET que libera la memoria de los objetos a los que ya no apunta ninguna variable.'],
  ['referencias', '¿Qué pasa cuando se pasa un objeto como parámetro a un método?', 'El método recibe la referencia: si cambia el objeto, el cambio se ve también afuera del método.'],
  ['referencias', '¿Qué es la composición?', 'Que un objeto tenga a otro como atributo (un Auto tiene un Motor) y lo use para hacer su trabajo.'],
];

export const POO_1B_TEORIA_SECTIONS = Object.entries(S).map(([id, title]) => ({ id, title }));

export const POO_1B_TEORIA = Q.map(([seccion, enunciado, respuesta], i) => ({
  id: `1b-t${i + 1}`,
  numero: i + 1,
  categoria: 'teoria',
  seccion,
  enunciado,
  respuesta,
}));
