// 100 preguntas de teoría de Proyecto Informático II (mesa de diciembre), más
// complejas que las primeras 300: casos y "¿qué pasa si…?" sobre middlewares,
// JWT, Bcrypt, CORS, roles, errores y seguridad en el front. Todo dentro de los
// temas de la guía de la cursada. Agregadas el 18/12/2026.
//
// Las 300 anteriores siguen en pi2DicTeoria.js, ocultas a pedido del profe:
// para volver a mostrarlas, sumarlas de nuevo en src/config/subjects.js.

const S = {
  middlewares: 'Middlewares',
  jwt: 'JWT y sesión',
  bcrypt: 'Bcrypt',
  cors: 'CORS',
  permisos: 'Roles y permisos',
  errores: 'Códigos y errores',
  front: 'Seguridad en el front',
};

const Q = [
  // ---------- Middlewares (25) ----------
  ['middlewares', 'Un middleware hace res.status(401).json(...) sin return y después llama a next(). ¿Qué pasa?', 'El pedido sigue hasta el controlador, que intenta responder otra vez: aparece el error "Cannot set headers after they are sent", porque la respuesta ya se había enviado.'],
  ['middlewares', 'Si server.use(express.json()) está escrito después de las rutas, ¿qué le llega al controlador del register?', 'req.body llega undefined: los middlewares corren en el orden en que se declaran y el parser nunca se ejecutó antes de la ruta.'],
  ['middlewares', '¿Qué pasa si en una ruta se pone checkRole antes que verifyToken?', 'checkRole lee req.user, que todavía no existe: rompe al leer el rol de undefined o deja afuera a todos. Primero se autentica y después se autoriza.'],
  ['middlewares', '¿Cómo se arma un middleware que reciba parámetros, como checkRole("admin")?', 'Con una función que devuelve el middleware: const checkRole = (rol) => (req, res, next) => { ... }. Así el mismo código sirve para cualquier rol.'],
  ['middlewares', '¿Cómo haría checkRole para aceptar varios roles?', 'Recibe una lista, checkRole(["admin", "editor"]), y adentro usa roles.includes(req.user.rol) para decidir entre responder 403 o llamar a next().'],
  ['middlewares', 'Con server.use("/admin", verifyToken, adminRoutes), ¿qué rutas quedan protegidas?', 'Todas las que cuelgan de /admin, como /admin/users y /admin/stats. Las que están fuera de ese prefijo, como /login o /register, siguen libres.'],
  ['middlewares', '¿Qué problema aparece si verifyToken se aplica global, con server.use(verifyToken), antes de todas las rutas?', 'También protege /login y /register: nadie puede conseguir un token porque para pedirlo ya le exigen uno. Hay que aplicarlo por grupo o por ruta.'],
  ['middlewares', '¿Qué tiene que tener un middleware que consulta la base, por ejemplo para ver si el usuario sigue activo?', 'Ser async, usar await con User.findByPk(req.user.id), estar envuelto en try/catch para responder 500 si falla y llamar a next() solo si todo está bien.'],
  ['middlewares', 'Un middleware busca al usuario y lo guarda en req.usuario. ¿Qué gana el controlador?', 'No repite la consulta: usa req.usuario directamente. Y si el usuario no existe, el middleware ya cortó antes con 404.'],
  ['middlewares', 'En un middleware de seguridad, ¿qué trae cada uno: req.params, req.query, req.body y req.headers?', 'params viene en la ruta (/users/:id), query después del ?, body en el cuerpo (necesita express.json) y headers en las cabeceras, donde viaja Authorization con el token.'],
  ['middlewares', '¿Por qué el token se manda en un header y no en req.body?', 'Porque los GET no llevan body, y Authorization es el lugar estándar para las credenciales: así el mismo verifyToken sirve para cualquier método.'],
  ['middlewares', '¿Cómo se hace un middleware de "solo el dueño" para PATCH /users/:id?', 'Después de verifyToken, compara Number(req.params.id) con req.user.id: si no coinciden responde 403 y, si coinciden, llama a next().'],
  ['middlewares', '¿Por qué hay que convertir req.params.id con Number() antes de compararlo con req.user.id?', 'Porque req.params siempre trae texto: "5" === 5 da false y el dueño quedaría bloqueado. Hay que comparar valores del mismo tipo.'],
  ['middlewares', '¿Qué tiene de distinto un middleware de manejo de errores?', 'Recibe cuatro parámetros (err, req, res, next) y va al final, después de las rutas. Express lo llama cuando alguien hace next(err) o se lanza un error.'],
  ['middlewares', '¿Qué hace next(error) dentro de un middleware o un controlador?', 'Saltea los middlewares comunes que faltan y va directo al middleware de errores, que responde siempre con el mismo formato, por ejemplo 500 con un mensaje.'],
  ['middlewares', '¿Para qué sirve un middleware al final de todas las rutas que responde 404?', 'Si ningún endpoint respondió, el pedido llega a ese último server.use y devuelve 404 "Ruta no encontrada" en JSON, en vez de la página por defecto de Express.'],
  ['middlewares', '¿Cómo sería un middleware de validación para el register?', 'Revisa req.body: si falta username o password, o la contraseña es corta, responde 400 indicando qué campo falla; si está todo bien, llama a next() y el controlador solo crea.'],
  ['middlewares', '¿Qué ventaja tiene validar en un middleware y no dentro del controlador?', 'Separa responsabilidades y permite reutilizar la misma validación, por ejemplo en el register y en el cambio de contraseña, sin repetir código.'],
  ['middlewares', 'Un logger global hace console.log(req.body). ¿Qué problema de seguridad tiene?', 'En el login y el register deja las contraseñas en texto plano en la consola o en los logs. Hay que registrar el método y la ruta, nunca datos sensibles.'],
  ['middlewares', '¿Cómo funciona un middleware que limita los pedidos, por ejemplo 5 logins por minuto?', 'Guarda cuántos pedidos hizo cada usuario o IP y desde cuándo. Si se pasa del límite responde 429; si no, suma uno y llama a next().'],
  ['middlewares', '¿Qué código corresponde a "demasiados pedidos" y por qué no es 403?', '429 Too Many Requests. No es falta de permiso sino exceso de pedidos: el mismo cliente puede volver a intentar más tarde.'],
  ['middlewares', 'Un middleware global de mantenimiento responde 503 a todos. ¿Qué conviene dejar pasar?', 'Al menos el login y las rutas de los administradores, para que puedan entrar y apagar el modo mantenimiento. Si no, nadie lo puede desactivar desde la API.'],
  ['middlewares', '¿Cómo comparten información dos middlewares que van uno detrás del otro?', 'A través del objeto req: el primero guarda algo (req.user, req.plan) y el siguiente lo lee, porque todos los de la misma ruta reciben el mismo req.'],
  ['middlewares', 'En server.get("/admin", verifyToken, checkRole("admin"), getAdmin), el token es válido pero el rol es "user". ¿Qué se responde y quién lo responde?', '403, y lo responde checkRole: verifyToken ya llamó a next() porque el token era válido, pero checkRole corta antes de llegar al controlador.'],
  ['middlewares', '¿Por qué un middleware no debería mandar dos respuestas distintas según el caso sin cortar con return?', 'Porque cada pedido admite una sola respuesta. Si no se corta con return, el código sigue y puede intentar responder de nuevo o llamar a next() después de haber respondido.'],

  // ---------- JWT y sesión (20) ----------
  ['jwt', '¿Por qué un usuario no puede pasarse a "admin" editando el payload de su token?', 'Porque la firma se calcula con el header, el payload y JWT_SECRET: si cambia el payload, la firma deja de coincidir y jwt.verify lo rechaza.'],
  ['jwt', 'Si alguien roba un token válido, ¿puede usarlo?', 'Sí, hasta que venza: como la pulsera del recital, quien la tiene puesta pasa. Por eso conviene un expiresIn corto y cuidar dónde se guarda el token.'],
  ['jwt', '¿Qué pasa con los tokens ya entregados si se cambia JWT_SECRET?', 'Dejan de ser válidos, porque su firma no coincide con la clave nueva: todos los usuarios tienen que volver a loguearse.'],
  ['jwt', '¿Por qué no conviene guardar en el token datos que cambian seguido, como el plan o los puntos?', 'El token queda con el valor del momento del login: si cambia en la base, el token sigue diciendo lo viejo hasta que vence. Lo que cambia se consulta en la base.'],
  ['jwt', 'El admin le cambia el rol a un usuario. Si el rol viaja en el token, ¿cuándo se nota el cambio?', 'Recién cuando ese usuario vuelve a loguearse y recibe un token nuevo. Mientras tanto, verifyToken sigue leyendo el rol viejo.'],
  ['jwt', '¿Qué datos conviene poner en el payload del JWT y cuáles nunca?', 'Los mínimos para identificar y autorizar: id, username y rol. Nunca la contraseña ni datos sensibles, porque el payload se puede leer sin la clave.'],
  ['jwt', '¿Qué diferencia hay entre jwt.decode y jwt.verify?', 'decode solo lee el payload sin comprobar nada; verify comprueba la firma y el vencimiento. Para proteger una ruta siempre se usa verify.'],
  ['jwt', '¿Qué campos agrega jwt.sign al payload por su cuenta?', 'iat, la fecha en que se emitió, y, si se usa expiresIn, exp, la fecha en que vence. Los dos van en segundos.'],
  ['jwt', '¿Qué lanza jwt.verify con un token vencido y qué debería hacer verifyToken?', 'Un TokenExpiredError. El catch de verifyToken responde 403 "Token inválido o expirado" (como lo vimos en clase) para que el front mande a loguearse.'],
  ['jwt', '¿Qué pasa si el front manda "Authorization: eyJ..." sin la palabra Bearer?', 'authHeader.split(" ")[1] da undefined, así que verifyToken lo trata como si no hubiera token y responde 401.'],
  ['jwt', '¿Por qué el login no puede firmar el token antes de comparar la contraseña?', 'Porque entregaría acceso aunque la contraseña sea incorrecta. El orden es findOne, bcrypt.compare y, solo si da true, jwt.sign.'],
  ['jwt', '¿Dónde va JWT_SECRET y por qué no se sube al repositorio?', 'En el archivo .env (process.env.JWT_SECRET), que está en el .gitignore. Si se sube, cualquiera que lo lea puede fabricar tokens válidos.'],
  ['jwt', '¿Qué pasa si process.env.JWT_SECRET llega undefined?', 'jwt.sign falla ("secretOrPrivateKey must have a value") y el login responde 500. Hay que cargar el .env con dotenv antes de usar la variable.'],
  ['jwt', 'Si los JWT no se guardan en el servidor, ¿cómo se cierra la sesión en todos los dispositivos?', 'Con una columna tokenVersion en User que viaja en el token: al cerrar todas las sesiones se le suma 1 y verifyToken rechaza los tokens con la versión vieja.'],
  ['jwt', '¿Por qué con JWT el servidor no necesita una tabla de sesiones?', 'Porque el token lleva los datos firmados: verificar la firma alcanza para saber quién hace el pedido, sin consultar la base en cada uno.'],
  ['jwt', 'El token es válido pero el usuario fue borrado de la base. ¿Qué responde GET /dashboard?', 'Si solo se verifica el token, responde como si nada. Por eso conviene buscar al usuario con findByPk(req.user.id) y responder 404 si ya no existe.'],
  ['jwt', '¿Qué expiresIn conviene y qué pasa si es muy largo o muy corto?', 'Algo como "1h". Si dura días, un token robado sirve mucho tiempo; si dura segundos, el usuario tiene que loguearse a cada rato.'],
  ['jwt', '¿Cómo se entera el front de que el token venció?', 'La API responde 401 o 403 en una ruta protegida. El front lo detecta en el catch de Axios, borra el token y manda al usuario al login.'],
  ['jwt', 'Un compañero quiere guardar el token en la base en cada login. ¿Hace falta para que JWT funcione?', 'No: el token se valida con su firma. Guardarlo solo sirve para funciones extra, como listar dispositivos o revocar una sesión puntual.'],
  ['jwt', '¿Por qué el catch de verifyToken tiene que responder con return?', 'Para cortar ahí el middleware. Si no, el código seguiría y podría terminar llamando a next() con un token inválido.'],

  // ---------- Bcrypt (12) ----------
  ['bcrypt', '¿Por qué no sirve User.findOne({ where: { username, password } }) en el login?', 'Porque en la base está el hash y no la contraseña: nunca coincide. Se busca solo por username y después se usa bcrypt.compare.'],
  ['bcrypt', 'Si el login responde "El usuario no existe" o "La contraseña es incorrecta" por separado, ¿qué problema hay?', 'Le confirma a un atacante qué usuarios existen. Conviene un único mensaje para los dos casos: "Credenciales incorrectas".'],
  ['bcrypt', '¿Qué pasa si se olvida el await en const ok = bcrypt.compare(password, user.password)?', 'ok queda como una promesa, que siempre cuenta como verdadera: el if (!ok) nunca corta y cualquiera entra con cualquier contraseña.'],
  ['bcrypt', '¿Qué pasa si PATCH /me actualiza la contraseña sin hashearla?', 'Queda guardada en texto plano: el usuario ya no puede loguearse, porque compare espera un hash, y la contraseña queda expuesta en la base.'],
  ['bcrypt', '¿Por qué el hash de Bcrypt empieza con algo como $2b$12$?', 'Porque guarda adentro el algoritmo, las rondas y la sal. Por eso bcrypt.compare no necesita que le pasemos la sal: la saca del mismo hash.'],
  ['bcrypt', '¿Por qué no conviene subir las rondas de Bcrypt a 20?', 'Cada ronda más duplica el tiempo: con 20, cada login tardaría muchísimo y el servidor se trabaría. Entre 10 y 12 se equilibran seguridad y velocidad.'],
  ['bcrypt', '¿Por qué que el hash sea lento es una ventaja?', 'Quien robe la base tiene que probar millones de contraseñas, y si cada intento tarda, la fuerza bruta deja de ser práctica. Para un usuario normal la demora no se nota.'],
  ['bcrypt', '¿Qué es un ataque de fuerza bruta y qué lo frena?', 'Probar contraseñas una tras otra. Bcrypt hace lento cada intento contra la base robada y un límite de intentos (429 o bloqueo temporal) frena los intentos contra la API.'],
  ['bcrypt', '¿Cómo se implementa "cambiar contraseña" de forma segura?', 'Detrás de verifyToken: pedir la actual y verificarla con bcrypt.compare, validar la nueva, hashearla con bcrypt.hash y recién ahí guardarla.'],
  ['bcrypt', '¿Qué largo necesita la columna password y qué pasa si es corta?', 'Al menos 60 caracteres, por eso usamos STRING(255): el hash de Bcrypt mide 60. Si la columna es más corta, el hash se corta y el login falla siempre.'],
  ['bcrypt', '¿Se puede validar el largo mínimo de la contraseña después de hashearla?', 'No: el hash siempre mide 60 caracteres. El largo se valida antes de bcrypt.hash, sobre la contraseña que escribió el usuario.'],
  ['bcrypt', '¿Cómo se evita que el hash salga en GET /users?', 'Con attributes: { exclude: ["password"] } en el findAll, o armando la respuesta solo con los campos públicos.'],

  // ---------- CORS (10) ----------
  ['cors', 'Con cors({ origin: "http://localhost:5173" }), ¿qué pasa si Vite levanta el front en el 5174 porque el 5173 estaba ocupado?', 'Cambió el puerto, así que es otro origen: el navegador bloquea las respuestas. Hay que agregar ese origen o liberar el 5173.'],
  ['cors', '¿CORS protege a la API de que alguien le pegue con Postman o con un script?', 'No: CORS lo aplica solo el navegador. Para proteger la API hacen falta autenticación (JWT) y autorización (roles), no CORS.'],
  ['cors', '¿Qué es el pedido preflight (OPTIONS)?', 'Una consulta previa que hace el navegador antes de ciertos pedidos, por ejemplo con el header Authorization o con PUT y DELETE, para preguntar si ese origen y ese método están permitidos.'],
  ['cors', '¿Por qué un GET simple funciona y el mismo pedido con Authorization falla por CORS?', 'Porque el header Authorization dispara el preflight. Si la API no responde bien al OPTIONS, el navegador ni siquiera manda el pedido real.'],
  ['cors', '¿Dónde tiene que ir server.use(cors()) respecto de verifyToken?', 'Antes. Si verifyToken corre primero, el preflight OPTIONS llega sin token, recibe 401 sin los headers de CORS y el navegador bloquea todo.'],
  ['cors', '¿Cómo se permite más de un origen?', 'Pasándole un array: cors({ origin: ["http://localhost:5173", "https://mi-front.netlify.app"] }).'],
  ['cors', '¿Por qué el error de CORS aparece en la consola del navegador y no en la de la API?', 'Porque la API respondió normalmente. Es el navegador el que, al no ver el permiso en los headers de la respuesta, no se la entrega al código de React.'],
  ['cors', '¿Qué header de la respuesta habilita CORS?', 'Access-Control-Allow-Origin, que agrega la librería cors con el origen permitido, o con * si se permite cualquiera.'],
  ['cors', 'Al publicar el front en Internet, ¿qué hay que cambiar en CORS?', 'Agregar el dominio publicado del front en origin. Si solo figura localhost:5173, el front publicado queda bloqueado.'],
  ['cors', '¿Cómo se ve un error de CORS desde Axios?', 'El pedido cae en el catch con "Network Error" y sin err.response, aunque la API haya respondido: el navegador no dejó leer la respuesta.'],

  // ---------- Roles y permisos (13) ----------
  ['permisos', '¿Por qué no alcanza con esconder el botón "Borrar" en React para los que no son admin?', 'Porque cualquiera puede mandar el DELETE con Postman o desde la consola. La regla tiene que estar en la API, con checkRole; el front solo acomoda la pantalla.'],
  ['permisos', '¿Por qué el register tiene que ignorar el rol que llega en el body?', 'Si lo aceptara, cualquiera se registraría como admin mandando { rol: "admin" }. El rol se pone por defecto en "user" y solo lo cambia un admin.'],
  ['permisos', '¿Qué problema tiene hacer User.update(req.body) en PATCH /me?', 'Deja cambiar cualquier campo, incluso rol o plan. Hay que elegir qué campos se aceptan, por ejemplo solo nombre y bio.'],
  ['permisos', '¿Cómo se asegura que un usuario solo edite su propio perfil?', 'Usando PATCH /me con el id de req.user, que sale del token, o, si la ruta es /users/:id, comparando ese id con req.user.id y respondiendo 403 si no coincide.'],
  ['permisos', 'Un usuario quiere borrar algo que existe pero es de otro. ¿Se responde 403 o 404?', '403 dice "existe, pero no podés"; algunos prefieren 404 para no revelar que existe. Lo importante es no borrarlo y responder siempre igual.'],
  ['permisos', '¿Cómo se combina "el dueño o un admin" en un mismo middleware?', 'Si req.user.rol es "admin" o req.user.id coincide con Number(req.params.id), llama a next(); si no, 403. Va después de verifyToken.'],
  ['permisos', '¿Qué diferencia hay entre proteger por rol y proteger por plan?', 'El rol define qué puede administrar; el plan, a qué funciones pagas accede. Las dos son autorización y se revisan en un middleware después de verifyToken.'],
  ['permisos', '¿Por qué un middleware de plan conviene que lea el plan de la base y no del token?', 'Porque el plan puede cambiar (al suscribirse o al vencer) mientras el token sigue vivo. Leyéndolo con findByPk, el cambio vale al instante.'],
  ['permisos', '¿Cómo sería un middleware que deja pasar solo a usuarios con el email verificado?', 'Después de verifyToken busca al usuario: si emailVerificado es false responde 403 "Verificá tu email" y, si es true, llama a next().'],
  ['permisos', '¿Qué es el principio de menor privilegio aplicado a la API?', 'Dar a cada usuario solo los permisos que necesita: todos empiezan como "user" y las rutas de administración quedan detrás de checkRole("admin").'],
  ['permisos', '¿Por qué GET /users no debería devolver todos los campos a cualquier usuario logueado?', 'Expone datos personales como el email, el rol o las fechas. Hay que elegir los atributos públicos y dejar el resto solo para el dueño o el admin.'],
  ['permisos', 'Si el register siempre crea "user", ¿cómo aparece el primer admin?', 'Creándolo al iniciar el servidor si no hay ninguno (con la contraseña hasheada) o cambiando el rol a mano en la base. Después, ese admin promueve a otros.'],
  ['permisos', 'Si checkRole no encuentra req.user, ¿debería responder 403?', 'Mejor 401: si no hay usuario es porque faltó autenticarse. En la práctica no pasa si verifyToken siempre va antes.'],

  // ---------- Códigos y errores (10) ----------
  ['errores', '¿Qué código corresponde a cada caso: falta el token, token inválido y rol insuficiente?', 'Falta el token: 401. Token inválido o vencido: 403, como lo vimos en clase (algunos usan 401). Rol insuficiente: 403.'],
  ['errores', '¿Qué responde el register si el username ya existe?', '400 (o 409 Conflict) con un mensaje claro. Se puede revisar antes con findOne o atrapar el SequelizeUniqueConstraintError.'],
  ['errores', '¿Qué es SequelizeUniqueConstraintError y cuándo aparece?', 'El error que lanza Sequelize al guardar un valor repetido en una columna con unique: true, por ejemplo al registrar dos veces el mismo email.'],
  ['errores', '¿Por qué no conviene responder res.status(500).json(error) con el error completo?', 'Puede mostrar detalles internos (consultas, tablas, rutas del servidor) que le sirven a un atacante. Se responde un mensaje genérico y el detalle va a console.error.'],
  ['errores', '¿Qué diferencia hay entre validar en el modelo (allowNull, validate) y en el controlador?', 'El modelo es la última barrera: aunque el controlador se olvide de algo, no entran datos inválidos. El controlador valida antes para responder 400 con un mensaje claro.'],
  ['errores', '¿Qué validación de Sequelize sirve para el email y qué pasa si falla?', 'validate: { isEmail: true }. Si el valor no es un email, Sequelize lanza un SequelizeValidationError que el controlador convierte en un 400.'],
  ['errores', '¿Por qué las consultas de Sequelize evitan la inyección SQL?', 'Porque Sequelize escapa los valores en lugar de pegarlos tal cual en el SQL: un username como "\' OR 1=1 --" se busca como texto y no se ejecuta.'],
  ['errores', '¿Con qué código responden un login y un register exitosos?', 'El login responde 200 con el token y algunos datos públicos; el register responde 201 Created, porque se creó un recurso nuevo.'],
  ['errores', 'Un DELETE protegido salió bien y no hay nada para devolver. ¿Qué código corresponde?', '204 No Content, o 200 con un mensaje. Lo importante es que no sea un 4xx, porque no hubo ningún error.'],
  ['errores', '¿Por qué los controladores async con Sequelize necesitan try/catch?', 'Si la consulta falla (base caída, dato repetido) y no hay catch, el pedido queda sin respuesta o se corta mal. Con catch se responde 400 o 500 según el caso.'],

  // ---------- Seguridad en el front (10) ----------
  ['front', '¿Cómo se manda el token en todas las llamadas de Axios sin repetirlo?', 'Con una instancia (axios.create) y un interceptor de request que lea localStorage.getItem("token") y agregue el header Authorization con "Bearer " + token.'],
  ['front', '¿Para qué sirve un interceptor de respuesta en Axios?', 'Para atrapar en un solo lugar los 401 y 403: borrar el token, avisar que la sesión venció y mandar al login.'],
  ['front', '¿Qué riesgo tiene guardar el token en localStorage?', 'Cualquier script que corra en la página puede leerlo. Por eso no se agrega código de terceros sin revisar ni se muestra como HTML lo que escribe el usuario.'],
  ['front', '¿Cómo se arma una ruta protegida con React Router?', 'Un componente que revisa si hay token: si no hay, devuelve <Navigate to="/login" />; si hay, muestra la página. Se usa envolviendo el element de la ruta.'],
  ['front', 'Si la ruta protegida del front solo revisa que exista un token, ¿qué pasa con uno vencido?', 'Deja ver la pantalla, pero los pedidos a la API fallan con 401 o 403. El front tiene que reaccionar a esas respuestas y mandar al login.'],
  ['front', '¿Por qué el front no tiene que guardar la contraseña, ni siquiera en un estado?', 'Después del login ya no la necesita: alcanza con el token. Guardarla solo suma riesgo si alguien accede a la memoria o al almacenamiento del navegador.'],
  ['front', '¿Cómo se cierra la sesión correctamente en el front?', 'Se borra el token con localStorage.removeItem("token"), se limpia el estado del usuario y se navega al login con useNavigate, reemplazando el historial.'],
  ['front', '¿Para qué sirve { replace: true } en navigate("/login", { replace: true })?', 'Reemplaza la entrada del historial: con la flecha de atrás, el usuario no vuelve a la pantalla protegida.'],
  ['front', '¿Cómo se muestra el nombre del usuario logueado sin guardar todo en localStorage?', 'Pidiéndolo a GET /me con el token, en un useEffect al cargar, y guardándolo en un estado. La fuente de verdad es la API.'],
  ['front', '¿Cómo se maneja en el front el 403 de un middleware de plan?', 'En el catch se revisa si err.response.status es 403 y se muestra un Alert con el mensaje de la API, por ejemplo "Necesitás el plan premium", en vez de un error genérico.'],
];

export const PI2_DIC_TEORIA_SEG_SECTIONS = Object.entries(S).map(([id, title]) => ({ id, title }));

export const PI2_DIC_TEORIA_SEG = Q.map(([seccion, enunciado, respuesta], i) => ({
  id: `diciembre-s${i + 1}`,
  numero: i + 1,
  categoria: 'teoria',
  seccion,
  enunciado,
  respuesta,
}));
