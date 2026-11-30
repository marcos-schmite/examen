// 2.º bimestre de POO: herencia, abstracción, interfaces y excepciones en C# por
// consola, sin API. Sale de la guía de estudio del laboratorio (mayo: clases
// abstractas, override, base, Institución → Banco/Escuela/Hospital, algoritmos con
// listas; junio: interfaces como IHotel e IControlable, try/catch/finally,
// excepciones personalizadas y when).
//
// 50 blancas (1-50, fáciles): una clase padre con dos hijas, o una interfaz
// implementada en dos clases, probadas en Program.cs.
// 50 negras (51-100, difíciles): clases abstractas con listas polimórficas y
// excepciones propias.
//
// Cada fila: [sección, título, clases, métodos, Program.cs].

const BLANCAS = [
  // ---------- Herencia y override (1-25) ----------
  ['herencia', 'Vehículos', 'Vehiculo (patente, marca) con las hijas Auto (puertas) y Moto (cilindrada). Los constructores de las hijas usan : base(patente, marca).', 'virtual Descripcion() en Vehiculo; override en cada hija que agrega su dato propio.', 'Crear un Auto y una Moto y mostrar la descripción de los dos.'],
  ['herencia', 'Empleados', 'Empleado (nombre, sueldoBase) con las hijas Gerente (bono) y Cajero (horasExtra).', 'virtual CalcularSueldo(): el Gerente suma el bono y el Cajero suma 2000 por hora extra.', 'Crear un empleado de cada tipo y mostrar los tres sueldos.'],
  ['herencia', 'Animales', 'Animal (nombre, edad) con las hijas Perro (raza) y Gato (esDeInterior).', 'virtual HacerSonido() devuelve "..."; override en Perro ("Guau") y Gato ("Miau").', 'Crear un perro y un gato y hacer que se presenten y hagan su sonido.'],
  ['herencia', 'Instituciones', 'Institucion (nombre, direccion) con las hijas Escuela (alumnos), Hospital (camas) y Banco (sucursales).', 'virtual Presentarse() con nombre y dirección; cada hija agrega su dato con base.Presentarse().', 'Crear una de cada tipo y llamar a Presentarse().'],
  ['herencia', 'Publicaciones', 'Publicacion (autor, descripcion) con las hijas PostFoto (imagenUrl) y Reel (duracionSegundos).', 'virtual Mostrar(); el Reel muestra la duración como "0:45".', 'Crear un post y un reel del mismo autor y mostrarlos.'],
  ['herencia', 'Tipos de cuenta', 'CuentaBancaria (titular, saldo) con las hijas CajaDeAhorro y CuentaCorriente (descubierto de 50000).', 'virtual Extraer(monto): la caja de ahorro no puede quedar en negativo y la cuenta corriente puede bajar hasta el descubierto.', 'Extraer el mismo monto de las dos y mostrar cuál pudo.'],
  ['herencia', 'Figuras', 'Figura (color) con las hijas Circulo (radio) y Rectangulo (base, altura).', 'virtual Area() devuelve 0; cada hija la sobrescribe con su fórmula (Math.PI).', 'Crear un círculo y un rectángulo y mostrar color y área.'],
  ['herencia', 'Personas de la escuela', 'Persona (nombre, dni) con las hijas Alumno (curso) y Docente (materia).', 'override Presentarse(): "Soy Ana, alumna de 5.º 15" o "Soy Juan, docente de POO".', 'Crear dos alumnos y un docente y presentarlos.'],
  ['herencia', 'Productos del súper', 'Producto (nombre, precio) con las hijas Alimento (diasParaVencer) y Electrodomestico (garantiaMeses).', 'virtual PrecioFinal(): el alimento baja 30 % si vence en menos de 3 días; el electrodoméstico suma 5000 con más de 12 meses de garantía.', 'Mostrar el precio final de dos alimentos y un electrodoméstico.'],
  ['herencia', 'Dispositivos', 'Dispositivo (marca, encendido) con las hijas Celular (numero) y Notebook (ram).', 'Encender() y Apagar() en la base; override Info() en cada hija.', 'Encender los dos dispositivos y mostrar su información.'],
  ['herencia', 'Entradas para un recital', 'Entrada (evento, precio) con las hijas EntradaVip (+50 %) y EntradaEstudiante (−30 %).', 'virtual PrecioFinal() y override en cada hija.', 'Crear una entrada de cada tipo para el mismo evento y comparar los precios.'],
  ['herencia', 'Guerrero y mago', 'Personaje (nombre, vida) con las hijas Guerrero (fuerza) y Mago (mana).', 'virtual Atacar() devuelve el daño: el guerrero hace fuerza × 2 y el mago mana / 2 (y gasta 10 de mana).', 'Hacer que cada uno ataque tres veces y mostrar el daño.'],
  ['herencia', 'Dosis de la veterinaria', 'Mascota (nombre, peso) con las hijas Perro y Ave.', 'virtual DosisVacuna(): el perro recibe 0,1 ml por kilo y el ave una dosis fija de 0,2 ml.', 'Calcular la dosis de dos perros de distinto peso y de un ave.'],
  ['herencia', 'Habitaciones', 'Habitacion (numero, precioNoche) con las hijas Simple y Suite (jacuzzi).', 'virtual CalcularEstadia(noches); la suite cobra 20 % más por noche y suma 15000 si tiene jacuzzi.', 'Calcular 3 noches en cada tipo de habitación.'],
  ['herencia', 'Envíos', 'Envio (destino, peso) con las hijas EnvioNormal y EnvioExpress (horasDeEntrega).', 'virtual Costo(): el express cobra el doble si se entrega en menos de 24 horas.', 'Comparar el costo de un mismo paquete con los dos envíos.'],
  ['herencia', 'Instrumentos', 'Instrumento (nombre, marca) con las hijas Guitarra (cuerdas) y Bateria (piezas).', 'virtual Tocar() muestra un mensaje distinto en cada hija; Afinar() solo existe en Guitarra.', 'Tocar los dos instrumentos y afinar la guitarra.'],
  ['herencia', 'Permisos de usuario', 'Usuario (nombre, email) con las hijas Administrador (nivel) e Invitado.', 'virtual PuedeBorrar(): el administrador siempre puede, el invitado nunca y el usuario común solo si es el autor.', 'Probar los tres tipos de usuario borrando el mismo post.'],
  ['herencia', 'Consumo eléctrico', 'Electrodomestico (nombre, watts) con las hijas Heladera y Lavarropas (lavadosPorMes).', 'virtual ConsumoMensualKwh(): la heladera prende 24 h por día y el lavarropas 1 h por lavado.', 'Mostrar el consumo de cada uno y cuál gasta más.'],
  ['herencia', 'Transporte público', 'Transporte (linea, capacidad) con las hijas Colectivo y Tren (vagones).', 'virtual CapacidadTotal(): el tren tiene 100 lugares por vagón.', 'Crear un colectivo y un tren de 6 vagones y comparar la capacidad.'],
  ['herencia', 'Menú del bar', 'Plato (nombre, precio) con las hijas PlatoPrincipal (guarnicion) y Postre (sinTacc).', 'override Descripcion(): el postre agrega "Apto celíacos" si corresponde.', 'Mostrar un menú con dos principales y dos postres.'],
  ['herencia', 'Películas y series', 'Contenido (titulo, anio) con las hijas Pelicula (duracion) y Serie (temporadas, capitulosPorTemporada).', 'virtual DuracionTotal(): la serie calcula temporadas × capítulos × 45 minutos.', 'Mostrar cuánto se tarda en ver una película y una serie.'],
  ['herencia', 'Puntaje de jugadores', 'Jugador (nombre, camiseta) con las hijas Arquero (atajadas) y Delantero (goles).', 'virtual Puntaje(): el arquero suma 2 por atajada y el delantero 3 por gol.', 'Cargar un partido y mostrar quién sacó más puntaje.'],
  ['herencia', 'Notificaciones', 'Notificacion (destinatario, mensaje) con las hijas Email (asunto) y Sms (numero).', 'virtual Enviar(): "Enviando mail a..." o "SMS a..."; el SMS corta el mensaje en 160 caracteres.', 'Enviar una notificación de cada tipo con un mensaje largo.'],
  ['herencia', 'Imprenta', 'Documento (titulo, paginas) con las hijas Libro (isbn) y Revista (numeroEdicion).', 'virtual PrecioImpresion(): 50 por página; la revista cuesta la mitad si tiene más de 40 páginas.', 'Calcular el precio de un libro y de dos revistas.'],
  ['herencia', 'Sensores', 'Sensor (ubicacion, valor) con las hijas SensorTemperatura y SensorHumedad.', 'virtual EstaEnAlerta(): temperatura mayor a 40 o humedad mayor a 80.', 'Cargar valores y mostrar qué sensores están en alerta.'],

  // ---------- Interfaces (26-50) ----------
  ['interfaces', 'IControlable', 'Interfaz IControlable con Encender(), Apagar() y la propiedad EstaEncendido. La implementan Televisor y AireAcondicionado (temperatura).', 'Cada clase muestra un mensaje propio al encender y apagar.', 'Guardar los dos en variables de tipo IControlable, encenderlos y mostrar el estado.'],
  ['interfaces', 'IHotel', 'Interfaz IHotel con Reservar(habitacion), Cancelar(habitacion) y HabitacionesLibres(). La implementa Hotel con un array de 10 habitaciones (bool).', 'Reservar devuelve false si la habitación está ocupada o no existe.', 'Reservar tres habitaciones, cancelar una y mostrar las libres.'],
  ['interfaces', 'IComentable', 'Interfaz IComentable con Comentar(string texto) y CantidadComentarios. La implementan PostFoto y Video.', 'Los comentarios se guardan en una List<string>; el video no acepta comentarios de más de 50 caracteres.', 'Comentar en los dos y mostrar cuántos comentarios tiene cada uno.'],
  ['interfaces', 'IPagable', 'Interfaz IPagable con Pagar(monto) y Saldo. La implementan TarjetaCredito (límite) y BilleteraVirtual (saldo).', 'Si no alcanza, Pagar lanza InvalidOperationException con un mensaje claro.', 'Pagar lo mismo con las dos dentro de un try/catch y mostrar el mensaje cuando falla.'],
  ['interfaces', 'IImprimible', 'Interfaz IImprimible con Imprimir(). La implementan Factura (cliente, total) y Ticket (numero, items).', 'Cada uno imprime con su propio formato por consola.', 'Imprimir una factura y un ticket usando variables de tipo IImprimible.'],
  ['interfaces', 'IMedible', 'Interfaz IMedible con Area() y Perimetro(). La implementan Circulo, Cuadrado y Triangulo (equilátero).', 'Cada figura usa su fórmula.', 'Crear una de cada una y mostrar cuál tiene más área.'],
  ['interfaces', 'Volar y nadar', 'Interfaces IVolador (Volar()) e INadador (Nadar()). Pato implementa las dos, Pez solo INadador y Avion solo IVolador.', 'Cada clase muestra un mensaje distinto.', 'Hacer volar a todos los IVolador y nadar a todos los INadador.'],
  ['interfaces', 'IDescontable', 'Interfaz IDescontable con AplicarDescuento(porcentaje) y PrecioActual. La implementan Producto y Servicio.', 'El descuento va de 1 a 50 %; si no, lanza ArgumentException.', 'Aplicar un descuento válido y uno inválido (con try/catch) a cada uno.'],
  ['interfaces', 'IReproducible', 'Interfaz IReproducible con Play(), Pausa() y Stop(). La implementan Cancion y Podcast.', 'El podcast recuerda el minuto donde se pausó; Stop() lo vuelve a 0.', 'Reproducir, pausar y volver a reproducir los dos.'],
  ['interfaces', 'ICargable', 'Interfaz ICargable con Cargar(porcentaje) y NivelBateria. La implementan Celular y AutoElectrico.', 'El auto además calcula su autonomía: nivel × 4 km.', 'Cargar los dos y mostrar nivel y autonomía.'],
  ['interfaces', 'IAutenticable', 'Interfaz IAutenticable con IniciarSesion(email, clave), que devuelve bool. La implementan Usuario y Admin.', 'El Admin además pide un código de 4 dígitos.', 'Probar un inicio de sesión correcto y uno incorrecto con cada clase.'],
  ['interfaces', 'IEnviable', 'Interfaz IEnviable con Peso y CalcularEnvio(destino). La implementan Libro y Notebook.', 'Envío más caro si el destino no es "CABA"; la notebook suma un seguro del 5 %.', 'Calcular el envío de los dos a dos destinos.'],
  ['interfaces', 'Vender o alquilar', 'Interfaces IVendible (PrecioVenta) e IAlquilable (Alquilar(dias)). Auto implementa las dos y Bicicleta solo IAlquilable.', 'El alquiler del auto tiene 10 % de descuento a partir de 7 días.', 'Alquilar los dos por 7 días y mostrar el precio de venta del auto.'],
  ['interfaces', 'IExportable', 'Interfaz IExportable con ExportarCsv(), que devuelve un string con los datos separados por ;. La implementan Alumno y Producto.', 'Cada clase arma su propia línea.', 'Exportar dos alumnos y dos productos y mostrar las líneas.'],
  ['interfaces', 'IAlarma', 'Interfaz IAlarma con Activar(), Desactivar(codigo) y Sonar(). La implementan AlarmaCasa (código de 4 dígitos) y Despertador (hora).', 'La alarma de la casa solo se desactiva con el código correcto.', 'Activar y desactivar las dos, probando un código incorrecto.'],
  ['interfaces', 'IPuntuable', 'Interfaz IPuntuable con Calificar(estrellas) y Promedio. La implementan Restaurante y Pelicula.', 'Solo se aceptan de 1 a 5 estrellas; si no, ArgumentOutOfRangeException.', 'Calificar varias veces cada uno y mostrar los promedios.'],
  ['interfaces', 'IJugable', 'Interfaz IJugable con Jugar() y PuntajeMaximo. La implementan Videojuego y JuegoDeMesa (jugadores).', 'Jugar() genera un puntaje al azar y actualiza el máximo.', 'Jugar cinco veces a cada uno y mostrar los máximos.'],
  ['interfaces', 'IMovible', 'Interfaz IMovible con Mover(x, y) y Posicion. La implementan Personaje y Enemigo.', 'El enemigo se mueve como máximo 1 casillero por vez.', 'Mover a los dos hacia el mismo punto y mostrar dónde quedó cada uno.'],
  ['interfaces', 'IReservable', 'Interfaz IReservable con Reservar(fecha), Cancelar(fecha) y EstaLibre(fecha). La implementan CanchaDeFutbol y SalaDeReuniones.', 'Las fechas reservadas se guardan en una List<string>; no se reserva dos veces la misma.', 'Reservar la misma fecha dos veces y mostrar que la segunda falla.'],
  ['interfaces', 'IValidable', 'Interfaz IValidable con EsValido() y Errores(). La implementan FormularioRegistro (email con @, clave de 8 o más) y Direccion (calle no vacía, número mayor a 0).', 'Errores() devuelve la lista de problemas encontrados.', 'Validar un formulario con errores y mostrar la lista.'],
  ['interfaces', 'Herencia más interfaz', 'Clase Electrodomestico (marca) e interfaz IProgramable (Programar(minutos)). Microondas hereda de Electrodomestico e implementa IProgramable; Licuadora solo hereda.', 'Programar acepta de 1 a 60 minutos.', 'Programar el microondas y mostrar que la licuadora no tiene ese método.'],
  ['interfaces', 'ICobrable', 'Interfaz ICobrable con CalcularCuota(). La implementan SocioGimnasio (por días de la semana) y AlumnoInstituto (por cantidad de materias).', 'Cada clase calcula la cuota con su propia regla.', 'Guardar cuatro objetos en una List<ICobrable> y mostrar el total a cobrar.'],
  ['interfaces', 'INotificable', 'Interfaz INotificable con Notificar(mensaje). La implementan Usuario y Grupo (con una lista de usuarios).', 'El grupo notifica a cada uno de sus miembros.', 'Notificar a un usuario y a un grupo de tres.'],
  ['interfaces', 'IRecargable', 'Interfaz IRecargable con Recargar(monto) y Saldo. La implementan TarjetaTransporte y CelularPrepago.', 'La tarjeta tiene un tope de 30000 de saldo; si se pasa, lanza InvalidOperationException.', 'Recargar los dos y probar el tope con un try/catch.'],
  ['interfaces', 'IGuardable', 'Interfaz IGuardable con Guardar() y Cargar(). La implementan PartidaGuardada (nivel, vidas) y Configuracion (volumen).', 'Guardar() copia los datos actuales a una copia interna y Cargar() los recupera.', 'Guardar, cambiar los datos y cargar para ver que vuelven.'],
];

const NEGRAS = [
  // ---------- Abstracción y polimorfismo (51-75) ----------
  ['abstraccion', 'Empleados polimórficos', 'Clase abstracta Empleado (nombre) con el método abstract CalcularSalario(). Hijas EmpleadoFullTime (sueldo mensual) y EmpleadoPorHora (horas, valorHora).', 'Recorrer una List<Empleado>: total de sueldos, quién cobra más y el promedio.', 'Cargar cinco empleados de los dos tipos y mostrar los resultados.'],
  ['abstraccion', 'Publicaciones abstractas', 'Clase abstracta Publicacion con el método abstract Mostrar(). Hijas PostFoto, Reel (duracionSegundos) e Historia (horasRestantes).', 'Recorrer una List<Publicacion> llamando a Mostrar(); contar los reels de más de 60 segundos y las historias vencidas.', 'Armar un feed de seis publicaciones y mostrarlo.'],
  ['abstraccion', 'Figuras geométricas', 'Clase abstracta Figura con abstract Area() y abstract Perimetro(). Hijas Circulo, Rectangulo y Triangulo.', 'Ordenar una List<Figura> por área (de menor a mayor) y buscar la de mayor perímetro.', 'Mostrar la lista ordenada y la figura con mayor perímetro.'],
  ['abstraccion', 'Medios de pago', 'Clase abstracta MedioDePago con abstract Pagar(monto). Hijas Efectivo (10 % de descuento), Tarjeta (cuotas, 5 % de recargo por cuota) y Transferencia.', 'Una List<MedioDePago> con los pagos del día: total cobrado y cuántos pagos hubo de cada tipo.', 'Registrar seis pagos y mostrar el resumen.'],
  ['abstraccion', 'Zoológico', 'Clase abstracta Animal con abstract Comer() y abstract KilosDeComida(). Hijas Leon, Elefante y Pinguino.', 'Total de comida diaria de una List<Animal> y cuántos animales hay de cada especie.', 'Cargar ocho animales y mostrar el total y el conteo.'],
  ['abstraccion', 'Presupuesto de instituciones', 'Clase abstracta Institucion (nombre) con abstract CalcularPresupuesto(). Hijas Escuela (alumnos), Hospital (camas) y Banco (sucursales).', 'En una List<Institucion>: la de mayor presupuesto y el total.', 'Cargar dos de cada tipo y mostrar los resultados.'],
  ['abstraccion', 'Peaje', 'Clase abstracta Vehiculo con abstract CalcularPeaje(). Hijas Auto, Camion (ejes × valor) y Moto.', 'Una List<Vehiculo> con los que pasaron por la cabina: recaudación total y cantidad de camiones.', 'Simular diez pasadas y mostrar la recaudación.'],
  ['abstraccion', 'Rol de personajes', 'Clase abstracta Personaje (vida, nivel) con abstract Atacar(Personaje objetivo) y virtual SubirNivel(). Hijas Guerrero, Mago y Arquero.', 'Una ronda en la que todos los personajes de la lista atacan a un jefe.', 'Simular rondas hasta que el jefe quede sin vida y mostrar quién dio el golpe final.'],
  ['abstraccion', 'Envío masivo', 'Clase abstracta Notificacion con abstract Enviar(). Hijas Email, Sms (máximo 160 caracteres) y Push.', 'Enviar una List<Notificacion> completa y contar cuántas hubo de cada tipo.', 'Cargar seis notificaciones y mostrar el resumen.'],
  ['abstraccion', 'Biblioteca', 'Clase abstracta Material (titulo, prestado) con abstract DiasDePrestamo(). Hijas Libro (14), Revista (7) y Dvd (3).', 'Buscar por título en una List<Material>, listar los disponibles y calcular la fecha de devolución con DateTime.', 'Prestar dos materiales y mostrar las fechas de devolución.'],
  ['abstraccion', 'Tienda online', 'Clase abstracta Producto con abstract CalcularEnvio(). Hijas ProductoFisico (peso) y ProductoDigital (envío 0).', 'Carrito como List<Producto>: total con envío, el producto más caro y los digitales filtrados.', 'Armar un carrito mixto y mostrar los resultados.'],
  ['abstraccion', 'Seguros', 'Clase abstracta Seguro (asegurado, sumaAsegurada) con abstract CalcularPrima(). Hijas SeguroAuto (antigüedad), SeguroHogar (m²) y SeguroVida (edad).', 'En una List<Seguro>: la prima total y el seguro con la prima más alta.', 'Cargar un seguro de cada tipo y mostrar los resultados.'],
  ['abstraccion', 'Planilla de estudiantes', 'Clase abstracta Estudiante con abstract Aprobo(). Hijas EstudianteRegular (promedio de 6 o más) y EstudianteLibre (final de 4 o más).', 'Porcentaje de aprobados, el mejor promedio y la lista ordenada por nombre.', 'Cargar seis estudiantes y mostrar la planilla.'],
  ['abstraccion', 'Sueldos del hospital', 'Clase abstracta Personal (nombre, horas) con abstract Sueldo(). Hijas Medico (guardias), Enfermero (turno noche +20 %) y Administrativo.', 'Buscar por nombre y calcular el total de sueldos por tipo de personal.', 'Cargar el personal y mostrar los totales por tipo.'],
  ['abstraccion', 'Catálogo de streaming', 'Clase abstracta Contenido (titulo, anio) con abstract Duracion(). Hijas Pelicula, Serie y Documental.', 'Tiempo total para ver todo, lista ordenada de más corto a más largo y filtro por año.', 'Mostrar el catálogo ordenado y los estrenos de 2026.'],
  ['abstraccion', 'Inmobiliaria', 'Clase abstracta Propiedad (direccion, m2) con abstract Precio(). Hijas Casa (patio), Departamento (piso, expensas) y Local.', 'Propiedades dentro de un rango de precio y la más barata por m².', 'Pedir el rango por consola y mostrar las que entran.'],
  ['abstraccion', 'Agenda de la veterinaria', 'Clase abstracta Turno (mascota, hora) con abstract Costo(). Hijas Consulta, Vacunacion y Cirugia.', 'Para la List<Turno> del día: recaudación, turnos de la tarde y lista ordenada por hora.', 'Cargar seis turnos y mostrar la agenda ordenada.'],
  ['abstraccion', 'Consumo del hogar', 'Clase abstracta Electrodomestico con abstract ConsumoKwhMes(). Hijas Heladera, Aire y Lavarropas.', 'Consumo total, el que más consume y el costo con una tarifa por kWh.', 'Cargar los electrodomésticos de una casa y mostrar la factura estimada.'],
  ['abstraccion', 'Ranking de deportistas', 'Clase abstracta Deportista con abstract Rendimiento(). Hijas Futbolista (goles, asistencias), Basquetbolista (puntos, rebotes) y Tenista (sets ganados).', 'Ranking: la lista ordenada por rendimiento de mayor a menor.', 'Mostrar el ranking con su posición.'],
  ['abstraccion', 'Intereses del banco', 'Clase abstracta Cuenta con abstract Extraer(monto) y virtual CalcularInteres(). Hijas CajaAhorro y CuentaCorriente.', 'Aplicar el interés a todas las cuentas de la lista y calcular el total depositado.', 'Mostrar los saldos antes y después de aplicar el interés.'],
  ['abstraccion', 'Comanda del restaurante', 'Clase abstracta ItemMenu (nombre, precio) con abstract EsAptoCeliaco(). Hijas Plato, Bebida (conAlcohol) y Postre.', 'Total de la comanda, los ítems aptos para celíacos y el ítem más pedido (con un contador).', 'Cargar una comanda de ocho ítems y mostrar el resumen.'],
  ['abstraccion', 'Transporte de carga', 'Clase abstracta Transporte con abstract CapacidadKg() y abstract CostoPorKm(). Hijas Camion, Camioneta y Moto.', 'Dado un envío (kg y km), elegir de la lista el transporte más barato que pueda llevarlo.', 'Probar con un envío liviano y uno pesado.'],
  ['abstraccion', 'Casa inteligente', 'Clase abstracta Sensor con abstract Leer() (usa Random) y abstract EnAlerta(). Hijas SensorTemperatura, SensorHumo y SensorMovimiento.', 'Leer todos los sensores de la lista cinco veces y guardar los que dieron alerta.', 'Mostrar el historial de alertas.'],
  ['abstraccion', 'Funciones de cine', 'Clase abstracta Funcion (pelicula, sala, entradasVendidas) con abstract PrecioEntrada(). Hijas Funcion2D, Funcion3D (anteojos) y Funcion4D.', 'Recaudación de cada función y la función con más entradas vendidas.', 'Cargar las funciones del día y mostrar el resumen.'],
  ['abstraccion', 'Correo postal', 'Clase abstracta Paquete (peso) con abstract Costo() y override ToString(). Hijas Carta, Encomienda e Internacional (impuesto).', 'Mostrar la lista con ToString(), el total y el paquete más pesado.', 'Cargar cinco paquetes y mostrar todo.'],

  // ---------- Excepciones personalizadas (76-100) ----------
  ['excepciones', 'Likes inválidos', 'Post con DarLike() y QuitarLike(). LikeInvalidoException con el id del post.', 'Quitar un like cuando hay 0 lanza LikeInvalidoException.', 'Capturarla con try/catch/finally; el finally muestra "Operación terminada".'],
  ['excepciones', 'Saldo insuficiente', 'CuentaBancaria y SaldoInsuficienteException con las propiedades SaldoActual y MontoPedido.', 'Extraer(monto) lanza la excepción si no alcanza; ArgumentException si el monto es 0 o negativo.', 'Dos catch distintos: uno muestra cuánto falta y el otro el error del monto; el finally muestra el saldo.'],
  ['excepciones', 'Stock insuficiente', 'Producto y StockInsuficienteException con la cantidad disponible.', 'Vender(cantidad) lanza la excepción si no hay stock y ArgumentException si la cantidad no es positiva.', 'Vender en un while hasta que se termine el stock y capturar cada caso.'],
  ['excepciones', 'Edad por consola', 'Persona con la propiedad Edad y EdadInvalidaException, que guarda el valor recibido.', 'El set de Edad lanza la excepción si el valor es menor a 0 o mayor a 120.', 'Pedir la edad con int.Parse; capturar FormatException y EdadInvalidaException y repetir hasta que sea válida.'],
  ['excepciones', 'Login con intentos', 'Usuario con IniciarSesion(clave); ClaveIncorrectaException (con IntentosRestantes) y CuentaBloqueadaException.', 'Cada error descuenta un intento; con el tercero se lanza CuentaBloqueadaException.', 'Pedir la clave en un while hasta entrar o bloquear la cuenta.'],
  ['excepciones', 'Reservas de hotel', 'IHotel implementada en Hotel; HabitacionOcupadaException (con el número) y HabitacionInexistenteException.', 'Reservar(numero) lanza una u otra según el caso.', 'Un catch para cada excepción con mensajes distintos.'],
  ['excepciones', 'Calculadora segura', 'Calculadora con Dividir(a, b) que lanza DivideByZeroException.', 'Leer los números con int.Parse dentro del try.', 'Catch para FormatException, DivideByZeroException y OverflowException y un catch (Exception) al final; el finally cuenta las operaciones.'],
  ['excepciones', 'Filtro when', 'Pedido con estados y EstadoInvalidoException con la propiedad Codigo (1 = ya entregado, 2 = cancelado).', 'CambiarEstado(nuevo) lanza la excepción con el código que corresponda.', 'catch (EstadoInvalidoException ex) when (ex.Codigo == 1) con un mensaje y otro catch para el resto.'],
  ['excepciones', 'Inscripción a materias', 'Alumno y Materia (cupo de 30, correlativa); CupoLlenoException y CorrelativaPendienteException (con el nombre de la correlativa).', 'Alumno.Inscribir(Materia m) valida el cupo y la correlativa.', 'Probar los dos errores y una inscripción correcta.'],
  ['excepciones', 'Garage', 'Clase abstracta Vehiculo con las hijas Auto y Moto (ocupa medio lugar). Garage con capacidad, GarageLlenoException y VehiculoDuplicadoException (con la patente).', 'Ingresar(Vehiculo v) lanza la excepción que corresponda.', 'Llenar el garage mezclando autos y motos hasta que salte la excepción.'],
  ['excepciones', 'Jerarquía de excepciones', 'AppException hereda de Exception; DatoInvalidoException y NoEncontradoException heredan de AppException.', 'Agenda.Agregar valida los datos y Agenda.Buscar(nombre) lanza NoEncontradoException.', 'Un solo catch (AppException ex) que atrapa las dos y muestra el tipo con ex.GetType().Name.'],
  ['excepciones', 'Cajero automático', 'Cajero con MontoNoMultiploException (múltiplo de 1000), LimiteDiarioException (máximo 200000 por día) y SaldoInsuficienteException.', 'Extraer(monto) valida en ese orden.', 'Menú con switch y un try/catch por cada extracción.'],
  ['excepciones', 'Pasajes de avión', 'Vuelo y Pasajero; SobreventaException y DniInvalidoException.', 'VenderPasaje(Pasajero p) lanza SobreventaException si no quedan asientos; el constructor de Pasajero valida el DNI.', 'El finally muestra los asientos libres después de cada venta.'],
  ['excepciones', 'Todos los errores juntos', 'Registro y ValidacionException con una List<string> de errores.', 'Validar(nombre, email, clave) junta todos los problemas y lanza una sola excepción con la lista.', 'Mostrar cada error de la lista en el catch.'],
  ['excepciones', 'Depósito con interfaz', 'Interfaz IAlmacenable con Guardar(producto) y Sacar(nombre); Deposito la implementa. DepositoLlenoException y ProductoNoEncontradoException.', 'Guardar y Sacar lanzan la excepción que corresponda.', 'Probar los dos errores con try/catch.'],
  ['excepciones', 'Ascensor con sobrepeso', 'Ascensor y SobrepesoException con los kilos de más.', 'Subir(Persona p) lanza la excepción; IrAlPiso(n) lanza ArgumentOutOfRangeException si el piso no existe.', 'Subir personas hasta pasar el peso y mostrar cuántos kilos sobran.'],
  ['excepciones', 'Excepción interna', 'Pago con Procesar() y PagoRechazadoException.', 'Procesar() atrapa un error interno (por ejemplo un FormatException) y lanza PagoRechazadoException con InnerException: throw new PagoRechazadoException("...", ex).', 'Mostrar ex.Message y ex.InnerException.Message.'],
  ['excepciones', 'Game over', 'Jugador con vidas y nivel; GameOverException y NivelMaximoException (nivel 10).', 'PerderVida() lanza GameOverException al llegar a 0 y SubirNivel() lanza NivelMaximoException.', 'Simular una partida en un while; el finally guarda el puntaje.'],
  ['excepciones', 'Turnos del consultorio', 'Agenda de un médico con HorarioInvalidoException y TurnoOcupadoException (con la hora).', 'Agendar(hora) solo acepta de 8 a 18 y sin repetir hora.', 'Cargar turnos por consola y mostrar el error de cada intento fallido.'],
  ['excepciones', 'Conversores', 'Interfaz IConversor con Convertir(valor), implementada por KmAMillas y CelsiusAFahrenheit. ValorFueraDeRangoException con Minimo y Maximo.', 'Kilómetros negativos o temperaturas bajo -273,15 lanzan la excepción.', 'Recorrer una List<IConversor> convirtiendo valores válidos e inválidos.'],
  ['excepciones', 'Tarjeta con descuento', 'TarjetaTransporte y la hija TarjetaEstudiantil (50 % de descuento); SaldoMinimoException y TarjetaBloqueadaException.', 'Viajar(tarifa) lanza SaldoMinimoException si el saldo queda por debajo de -500.', 'Viajar con las dos tarjetas hasta que salte la excepción.'],
  ['excepciones', 'Mesa de examen', 'Alumno y Examen; NoInscriptoException y MateriaAprobadaException.', 'Rendir(Examen e, int nota) lanza una u otra; si la nota no está entre 1 y 10, ArgumentOutOfRangeException.', 'Usar catch con when para la nota y un catch para cada excepción propia.'],
  ['excepciones', 'Delivery', 'Repartidor y Pedido con estados; RepartidorOcupadoException y EstadoInvalidoException.', 'Repartidor.Tomar(Pedido p) falla si ya lleva uno; Pedido.Entregar() falla si no fue despachado.', 'Simular dos pedidos y un solo repartidor.'],
  ['excepciones', 'Banco integrador', 'Clase abstracta Cuenta con las hijas CajaAhorro y CuentaCorriente, interfaz ITransferible, SaldoInsuficienteException y CuentaInexistenteException.', 'Banco con una List<Cuenta> y Transferir(origen, destino, monto).', 'Menú con switch (abrir, depositar, transferir) y try/catch en cada opción.'],
  ['excepciones', 'Mini Instagram por consola', 'Clase abstracta Publicacion con las hijas PostFoto y Reel, interfaz IComentable y Usuario con una List<Publicacion>.', 'Dar like dos veces con el mismo usuario lanza LikeDuplicadoException (los likes se guardan en una List<string>).', 'Feed por consola: publicar, dar like, comentar y mostrar todo.'],
];

const toCards = (rows, categoria, offset) =>
  rows.map(([seccion, titulo, clase, metodos, program], i) => ({
    id: `2b-${offset + i + 1}`,
    numero: offset + i + 1,
    categoria,
    seccion,
    titulo,
    clase,
    metodos,
    program,
  }));

export const POO_2B_SECTIONS = {
  blancas: [
    { id: 'herencia', title: 'Herencia y override', hint: '1–25' },
    { id: 'interfaces', title: 'Interfaces', hint: '26–50' },
  ],
  negras: [
    { id: 'abstraccion', title: 'Abstracción y polimorfismo', hint: '51–75' },
    { id: 'excepciones', title: 'Excepciones propias', hint: '76–100' },
  ],
};

export const POO_2B_CARDS = [
  ...toCards(BLANCAS, 'blancas', 0),
  ...toCards(NEGRAS, 'negras', BLANCAS.length),
];

// ---------- Teoría (100) ----------

const S = {
  herencia: 'Herencia',
  polimorfismo: 'Polimorfismo',
  abstraccion: 'Abstracción',
  interfaces: 'Interfaces',
  excepciones: 'Excepciones',
  listas: 'Algoritmos con listas',
};

const Q = [
  // ---------- Herencia (20) ----------
  ['herencia', '¿Qué es la herencia?', 'Un mecanismo por el que una clase hija toma los atributos y métodos de una clase padre y puede agregar o cambiar comportamiento.'],
  ['herencia', '¿Cómo se indica en C# que una clase hereda de otra?', 'Con dos puntos: class Moto : Vehiculo.'],
  ['herencia', '¿Qué relación expresa la herencia?', 'Una relación "es un": una Moto es un Vehículo y un Gerente es un Empleado.'],
  ['herencia', '¿De cuántas clases puede heredar una clase en C#?', 'De una sola. C# no tiene herencia múltiple de clases, aunque sí permite implementar varias interfaces.'],
  ['herencia', '¿Qué se hereda y qué no?', 'Se heredan atributos, propiedades y métodos. Los constructores no se heredan: se llaman con base.'],
  ['herencia', '¿Para qué sirve : base(...) en un constructor?', 'Para llamar al constructor del padre y pasarle los datos que inicializa él: public Moto(string patente, int cc) : base(patente).'],
  ['herencia', '¿Qué pasa si el padre no tiene constructor vacío y la hija no usa base?', 'Error de compilación: la hija tiene que llamar a algún constructor del padre con base(...).'],
  ['herencia', '¿En qué orden se ejecutan los constructores con herencia?', 'Primero el del padre y después el de la hija.'],
  ['herencia', '¿Qué es protected?', 'Un modificador que deja usar el miembro dentro de la clase y de sus hijas, pero no desde afuera.'],
  ['herencia', '¿Una hija puede usar un atributo private del padre?', 'No directamente. Tiene que usar una propiedad o un método public o protected del padre.'],
  ['herencia', '¿Qué es una jerarquía de clases?', 'El árbol que forman las clases al heredar: Institucion arriba y Banco, Escuela y Hospital abajo.'],
  ['herencia', '¿Qué es generalizar?', 'Encontrar lo que tienen en común varias clases y subirlo a una clase padre para no repetir código.'],
  ['herencia', '¿Qué es especializar?', 'Crear clases hijas que agregan datos o comportamiento propio a una clase más general.'],
  ['herencia', '¿Para qué sirve base.Metodo()?', 'Para llamar a la versión del padre desde un método sobrescrito y agregarle algo: base.Mostrar(); y después los datos propios.'],
  ['herencia', '¿Qué es una clase sealed?', 'Una clase que no se puede heredar.'],
  ['herencia', '¿De qué clase heredan todas las clases de C#?', 'De object (System.Object). Por eso todas tienen ToString(), Equals() y GetHashCode().'],
  ['herencia', '¿Cuándo no conviene usar herencia?', 'Cuando no hay una relación "es un". Si la relación es "tiene un" (un Auto tiene un Motor), corresponde composición.'],
  ['herencia', '¿Puede haber varios niveles de herencia?', 'Sí: Vehiculo → Auto → AutoElectrico. La última clase hereda de todas las de arriba.'],
  ['herencia', '¿Qué hace new delante de un método en la clase hija?', 'Oculta el método del padre en vez de sobrescribirlo. No es polimorfismo y conviene evitarlo.'],
  ['herencia', '¿Qué ventaja tiene la herencia para mantener el código?', 'Lo común se escribe una sola vez en el padre: si hay que cambiarlo, se corrige en un solo lugar.'],

  // ---------- Polimorfismo (15) ----------
  ['polimorfismo', '¿Qué es el polimorfismo?', 'Que el mismo método se comporte distinto según el tipo real del objeto que lo ejecuta.'],
  ['polimorfismo', '¿Qué hace virtual?', 'Marca un método del padre como sobrescribible y le da una implementación por defecto.'],
  ['polimorfismo', '¿Qué hace override?', 'Reemplaza en la hija la implementación de un método virtual o abstract del padre.'],
  ['polimorfismo', '¿Se puede hacer override de un método que no es virtual ni abstract?', 'No: da error de compilación.'],
  ['polimorfismo', '¿Puede una variable de tipo padre guardar un objeto hijo?', 'Sí: Empleado e = new Gerente(); al llamar a e.CalcularSueldo() se ejecuta la versión del Gerente.'],
  ['polimorfismo', '¿Cómo se aprovecha el polimorfismo con una lista?', 'Con una List<Empleado> que guarda EmpleadoFullTime y EmpleadoPorHora: un foreach llama a CalcularSalario() y cada uno calcula el suyo.'],
  ['polimorfismo', '¿Para qué se sobrescribe ToString()?', 'Para que el objeto se muestre con sus datos al imprimirlo: public override string ToString() => $"{Nombre} ({Edad})";'],
  ['polimorfismo', '¿Qué diferencia hay entre sobrecarga y sobrescritura?', 'Sobrecarga: mismo nombre y distintos parámetros en la misma clase. Sobrescritura: misma firma, y la hija reemplaza al padre con override.'],
  ['polimorfismo', '¿Qué hace el operador is?', 'Pregunta si un objeto es de un tipo; con if (p is Reel r) además lo convierte para usarlo como r.'],
  ['polimorfismo', '¿Qué hace el operador as?', 'Intenta convertir a un tipo y devuelve null si no se puede, en vez de lanzar una excepción.'],
  ['polimorfismo', '¿Qué es el upcasting?', 'Tratar a un objeto hijo como su padre (Vehiculo v = moto). Es automático y siempre funciona.'],
  ['polimorfismo', '¿Qué es el downcasting?', 'Convertir una referencia del padre a la hija ((Moto)v). Si el objeto no es de ese tipo, lanza InvalidCastException.'],
  ['polimorfismo', '¿Por qué es mejor el polimorfismo que muchos if preguntando el tipo?', 'Porque agregar un tipo nuevo no obliga a tocar ese código: alcanza con crear la clase y sobrescribir el método.'],
  ['polimorfismo', '¿Desde una variable de tipo padre se pueden usar los métodos propios de la hija?', 'No directamente: primero hay que convertirla a la hija, con is o con un cast.'],
  ['polimorfismo', '¿Qué es el polimorfismo con interfaces?', 'Usar una variable o una lista del tipo de la interfaz (List<IControlable>) y llamar al mismo método en objetos de clases distintas.'],

  // ---------- Abstracción (15) ----------
  ['abstraccion', '¿Qué es una clase abstracta?', 'Una clase marcada con abstract que no se puede instanciar; sirve como base para otras clases.'],
  ['abstraccion', '¿Qué es un método abstracto?', 'Un método declarado sin cuerpo (public abstract double Area();) que cada hija está obligada a implementar con override.'],
  ['abstraccion', '¿Una clase abstracta puede tener métodos con código?', 'Sí: además de los abstractos, puede tener métodos comunes, métodos virtuales, atributos y constructores.'],
  ['abstraccion', '¿Para qué tiene constructor una clase abstracta si no se instancia?', 'Lo usan las hijas con base(...) para inicializar los datos comunes.'],
  ['abstraccion', '¿Qué pasa si una hija no implementa un método abstracto?', 'Error de compilación, salvo que la hija también sea abstracta.'],
  ['abstraccion', '¿Qué pasa si se hace new de una clase abstracta?', 'Error de compilación: no se pueden crear objetos de una clase abstracta.'],
  ['abstraccion', '¿Se puede declarar una variable del tipo de una clase abstracta?', 'Sí: Figura f = new Circulo(3). La variable es del tipo abstracto y el objeto es de una clase concreta.'],
  ['abstraccion', '¿Cuándo conviene hacer una clase abstracta?', 'Cuando el concepto es general y no tiene sentido crearlo solo (un Empleado sin tipo), pero sus hijas comparten código.'],
  ['abstraccion', '¿Qué diferencia hay entre virtual y abstract?', 'virtual tiene implementación y sobrescribirlo es opcional; abstract no tiene implementación y sobrescribirlo es obligatorio.'],
  ['abstraccion', '¿Puede haber un método abstracto en una clase que no es abstracta?', 'No. Si la clase tiene un método abstract, la clase también tiene que ser abstract.'],
  ['abstraccion', '¿Qué es una clase concreta?', 'Una clase que sí se puede instanciar porque implementa todo lo que hereda.'],
  ['abstraccion', '¿Puede una propiedad ser abstracta?', 'Sí: public abstract string Tipo { get; } y cada hija la implementa con override.'],
  ['abstraccion', 'En el ejercicio de la guía, ¿por qué Publicacion es abstracta?', 'Porque no existe una publicación genérica: siempre es un PostFoto o un Reel, y cada uno se muestra a su manera.'],
  ['abstraccion', '¿Qué es la abstracción como pilar de la POO?', 'Mostrar solo lo esencial de un objeto y esconder los detalles. Las clases abstractas y las interfaces la llevan al código.'],
  ['abstraccion', '¿Una clase abstracta puede heredar de otra abstracta?', 'Sí, y no está obligada a implementar los métodos abstractos del padre: lo hará la primera clase concreta.'],

  // ---------- Interfaces (20) ----------
  ['interfaces', '¿Qué es una interfaz?', 'Un contrato que declara métodos y propiedades sin implementarlos; la clase que la implementa se compromete a definirlos todos.'],
  ['interfaces', '¿Cómo se nombran las interfaces en C#?', 'Con una I mayúscula adelante: IHotel, IControlable, IComentable.'],
  ['interfaces', '¿Cómo se implementa una interfaz?', 'Con dos puntos, igual que la herencia (class Hotel : IHotel), y escribiendo todos sus miembros como public.'],
  ['interfaces', '¿Cuántas interfaces puede implementar una clase?', 'Todas las que haga falta, separadas por comas: class Pato : IVolador, INadador.'],
  ['interfaces', '¿Una clase puede heredar de otra e implementar interfaces al mismo tiempo?', 'Sí. Primero va la clase y después las interfaces: class Microondas : Electrodomestico, IProgramable.'],
  ['interfaces', '¿Se puede instanciar una interfaz?', 'No: no existe new IHotel(). Se crea un objeto de una clase que la implemente.'],
  ['interfaces', '¿Se puede declarar una variable del tipo de una interfaz?', 'Sí: IControlable c = new Televisor(); con esa variable solo se usan los miembros de la interfaz.'],
  ['interfaces', '¿Qué pasa si una clase no implementa todos los métodos de su interfaz?', 'Error de compilación.'],
  ['interfaces', '¿Qué diferencia hay entre una interfaz y una clase abstracta?', 'La interfaz es un contrato sin estado (sin atributos ni constructor) y se pueden implementar varias; la clase abstracta puede tener código y atributos, pero se hereda de una sola.'],
  ['interfaces', '¿Qué relación expresa una interfaz?', 'Una relación "puede hacer": un Televisor es IControlable porque se puede encender y apagar.'],
  ['interfaces', '¿Cómo se logra algo parecido a la herencia múltiple en C#?', 'Implementando varias interfaces: así un mismo objeto cumple varios roles aunque herede de una sola clase.'],
  ['interfaces', '¿Una interfaz puede heredar de otra?', 'Sí: interface ISmartTv : IControlable. Quien implemente ISmartTv tiene que implementar las dos.'],
  ['interfaces', '¿Una interfaz puede tener propiedades?', 'Sí, sin implementación: bool EstaEncendido { get; }.'],
  ['interfaces', '¿Qué modificador tienen los miembros de una interfaz?', 'Son públicos, y en la clase que la implementa también tienen que ser public.'],
  ['interfaces', '¿Para qué sirve programar contra una interfaz?', 'Para que el código dependa del contrato y no de una clase concreta: se puede cambiar la implementación sin tocar a quien la usa.'],
  ['interfaces', 'Nombrá interfaces que vienen con .NET.', 'IEnumerable (permite recorrer con foreach), IComparable (permite ordenar) e IDisposable (libera recursos con using).'],
  ['interfaces', '¿Para qué sirve IComparable?', 'Tiene el método CompareTo(otro). Si una clase la implementa, List.Sort() puede ordenar sus objetos.'],
  ['interfaces', '¿Qué tienen en común dos clases que implementan la misma interfaz?', 'Solo el contrato: pueden venir de jerarquías distintas, como Pato y Avion, que son IVolador.'],
  ['interfaces', '¿Una interfaz puede tener constructores o atributos?', 'No: no guarda estado, solo declara qué se puede hacer.'],
  ['interfaces', 'En la guía, ¿qué le agrega IComentable a PostFoto?', 'Lo obliga a tener Comentar(string texto), así cualquier objeto comentable se usa igual sin importar su clase.'],

  // ---------- Excepciones (20) ----------
  ['excepciones', '¿Qué es una excepción?', 'Un error que ocurre mientras el programa corre y que, si nadie lo maneja, lo corta.'],
  ['excepciones', '¿Qué hace el bloque try?', 'Encierra el código que puede fallar, para poder atrapar la excepción si ocurre.'],
  ['excepciones', '¿Qué hace el bloque catch?', 'Atrapa la excepción lanzada en el try y ejecuta el código que la maneja: mostrar un mensaje, reintentar, etc.'],
  ['excepciones', '¿Qué hace finally?', 'Se ejecuta siempre, haya o no excepción. Sirve para cerrar recursos o mostrar un mensaje de cierre.'],
  ['excepciones', '¿Qué hace throw?', 'Lanza una excepción: throw new ArgumentException("El monto tiene que ser positivo");'],
  ['excepciones', '¿Qué es ex.Message?', 'La propiedad con el texto del error, el que se pasó al crear la excepción.'],
  ['excepciones', '¿Cómo se crea una excepción personalizada?', 'Con una clase que hereda de Exception y le pasa el mensaje a base: class SaldoInsuficienteException : Exception { public SaldoInsuficienteException(string m) : base(m) { } }'],
  ['excepciones', '¿Para qué sirve agregarle propiedades a una excepción propia?', 'Para llevar datos del error hasta el catch, como el saldo actual y el monto pedido.'],
  ['excepciones', '¿Cómo terminan los nombres de las excepciones?', 'Con Exception: LikeInvalidoException, StockInsuficienteException.'],
  ['excepciones', '¿Se pueden poner varios catch seguidos?', 'Sí. Se revisan en orden y entra el primero que coincide con el tipo; los más específicos van primero y Exception al final.'],
  ['excepciones', '¿Qué pasa si catch (Exception) va antes que uno más específico?', 'El específico nunca se alcanza, y el compilador marca error.'],
  ['excepciones', '¿Qué hace when en un catch?', 'Agrega una condición: catch (EstadoInvalidoException ex) when (ex.Codigo == 1) solo entra si se cumple.'],
  ['excepciones', '¿Qué excepción lanza int.Parse("hola")?', 'FormatException, porque el texto no tiene formato de número.'],
  ['excepciones', '¿Qué excepción aparece al dividir un entero por cero?', 'DivideByZeroException.'],
  ['excepciones', '¿Qué excepción aparece al usar una posición que no existe?', 'IndexOutOfRangeException en un array y ArgumentOutOfRangeException en una List.'],
  ['excepciones', '¿Qué hace throw; dentro de un catch?', 'Vuelve a lanzar la misma excepción y conserva dónde ocurrió originalmente.'],
  ['excepciones', '¿Qué es InnerException?', 'La excepción original guardada dentro de una nueva: throw new PagoRechazadoException("Falló el pago", ex);'],
  ['excepciones', '¿Qué pasa si ningún catch atrapa una excepción?', 'Sube por los métodos que llamaron hasta el principio del programa y, si nadie la atrapa, el programa se cierra mostrando el error.'],
  ['excepciones', '¿Cuándo conviene lanzar una excepción en vez de devolver false?', 'Cuando se rompe una regla que no debería pasar y quien llama se tiene que enterar sí o sí; no para el flujo normal del programa.'],
  ['excepciones', '¿Qué diferencia hay entre ArgumentException y una excepción propia?', 'ArgumentException es general para parámetros inválidos; una propia describe una regla del problema y puede llevar datos extra.'],

  // ---------- Algoritmos con listas (10) ----------
  ['listas', '¿Qué es List<T>?', 'Una colección de tamaño variable con elementos de tipo T: List<Empleado> empleados = new List<Empleado>();'],
  ['listas', '¿Qué diferencia hay entre List<T> y un array?', 'El array tiene tamaño fijo; la lista crece y se achica con Add y Remove.'],
  ['listas', '¿Qué hacen Add, Remove y Count?', 'Add agrega al final, Remove quita un elemento y Count dice cuántos hay.'],
  ['listas', '¿Cómo se busca el mayor de una lista?', 'Se guarda el primero como mayor y se recorre con foreach: si alguno lo supera, pasa a ser el mayor.'],
  ['listas', '¿Cómo se calcula un promedio con una lista?', 'Se suma con un foreach y se divide por Count, revisando antes que la lista no esté vacía.'],
  ['listas', '¿Cómo se filtra una lista sin LINQ?', 'Se crea una lista nueva y, dentro del foreach, se agregan con Add solo los elementos que cumplen la condición.'],
  ['listas', '¿Qué hacen Find y FindAll?', 'Find devuelve el primer elemento que cumple la condición (o null) y FindAll una lista con todos: empleados.FindAll(e => e.Sueldo > 500000).'],
  ['listas', '¿Se pueden borrar elementos de una lista dentro de un foreach?', 'No: cambia la colección mientras se recorre y lanza InvalidOperationException. Se usa un for de atrás para adelante o RemoveAll.'],
  ['listas', '¿Cómo se ordena una lista de objetos?', 'Con Sort y una comparación: lista.Sort((a, b) => a.Sueldo.CompareTo(b.Sueldo)), o implementando IComparable en la clase.'],
  ['listas', '¿Qué es el ordenamiento burbuja?', 'Un algoritmo que compara elementos vecinos e intercambia los que están desordenados, repitiendo pasadas hasta que no haya cambios.'],
];

export const POO_2B_TEORIA_SECTIONS = Object.entries(S).map(([id, title]) => ({ id, title }));

export const POO_2B_TEORIA = Q.map(([seccion, enunciado, respuesta], i) => ({
  id: `2b-t${i + 1}`,
  numero: i + 1,
  categoria: 'teoria',
  seccion,
  enunciado,
  respuesta,
}));
