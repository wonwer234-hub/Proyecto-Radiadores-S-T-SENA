El frontend esta creado con react + vite
el app.jsx es donde construimos nuestra tienda
el app.css es el estilo que le otorgamos a nuestra tienda
el index.css Son los estilos generales 
el main.jsx conecta el react con la pagina 
el package.json administra las dependencias 
el index.html  es el documento princial de HTML
-------------------------------------------------------------------------------------------------------
El node_module es para que cuando le demos click al apartado de inicio o catalogo o nosotros nos diriga a otra pagina distinta.
como se genero esto?
Con la instalacion de react-router-dom
-------------------------------------------------------------------------------------------------------
Cada vez que quieras actualizar el repositorio tienes que hacer tres pasos:
git add .
git commit -m "Describe lo que cambiaste"
git push
-------------------------------------------------------------------------------------------------------
para iniciar el servidor vamos a el apartado de vistual estudio en donde aparece los ... y ponemos new terminal y ponemos:
cd frontend
npm run dev (para abrir el servidor)
----------------------------------------------------------------------------------------------------------
17/12/2026
Creacion de el panel de administracion

Para abrir el panel y verificar que sirve, nos dirigimos al mapa de navegacion utilizamos la contraseña:

Usuario: admin
Contraseña: radiadores123

en dado caso que no utilizemos este usuario y esta contraseña nos aparecera "usuario o contraseña incorrecta"
si en dado caso si ingresamos con este login nos saldra el apartado "panel de administracion", en donde si deseamos
un nuevo producto, nos pedira nombre del radiador, precio, stock, tipo, y una ruta de imagen jpg. (obviamente estas imagenes
se deben agregar  en el apartado )

Ademas podemos editar o eliminar productor o agregar mas stock al productor que tenemos dandole click a editar.

La idea general. La tienda es una aplicación de una sola página hecha con React y Vite. El panel de administración es una página más, protegida con un login, que permite hacer el CRUD (crear, leer, actualizar y eliminar) del inventario y controlar el stock.

Dónde viven los datos. En App.jsx están tres estados con useState:

productos: la lista del inventario.
carrito: lo que el cliente va agregando.
esAdmin: si hay una sesión iniciada.

App les pasa esos datos y las funciones a cada página como props. Por eso Catalogo y Admin leen la misma lista: lo que cambias en el panel se ve en la tienda al instante.

Cómo se guardan. Con useEffect, cada vez que cambia productos o carrito se guarda en el localStorage del navegador. Así no se pierden al recargar. La sesión se guarda en sessionStorage, que se borra al cerrar la pestaña.

El CRUD. Son tres funciones en App.jsx que actualizan la lista sin modificarla directamente:

Crear: agrega un producto con un id nuevo (el mayor existente más uno).
Editar: recorre la lista con map y reemplaza el que coincide con el id.
Eliminar: usa filter para dejar fuera el que se borra.

El formulario. FormularioProducto usa campos controlados (el valor de cada campo está en un estado) y valida antes de guardar: nombre obligatorio, precio mayor que 0 y stock entero de 0 o más. Sirve tanto para crear como para editar, según reciba o no un producto inicial.

El panel. Admin.jsx calcula las estadísticas con reduce (unidades y valor del inventario) y filter (agotados y stock bajo, con umbral de 5 unidades). La tabla muestra una insignia de color según el stock: verde, naranja o rojo.

La protección de la ruta. En las rutas de App.jsx, /admin solo muestra el panel si esAdmin es verdadero. Si no, usa <Navigate to="/login"> y redirige.

El stock en la tienda. La tarjeta del producto bloquea el botón cuando está agotado, limita la cantidad al stock disponible y avisa "¡Últimas N unidades!". Además App impide que el carrito supere el stock.

El diseño. Está en App.css con variables CSS para los colores (gris y naranja), grid para las tarjetas y la tabla, y reglas responsive para celular.

Preguntas que pueden hacerte
¿El login es seguro? No, y hay que decirlo. El usuario y la contraseña están escritos en el código y cualquiera que inspeccione la página los ve. Es un login de prueba para mostrar el flujo; la seguridad real se hace en el backend, con usuarios en la base de datos, contraseñas cifradas y sesión validada por el servidor.
¿Dónde se guardan los datos? En el navegador (localStorage), no en una base de datos. Por eso no se comparten entre computadores. Con el backend pasarán a una base de datos.
¿Por qué localStorage? Para probar el panel sin servidor. Está pensado para reemplazarlo después por llamadas a una API.
¿El stock baja cuando alguien compra? Todavía no, porque "Finalizar compra" es un aviso. Eso se hará con los pedidos.
¿Qué sigue? Formulario de compra y pedidos, historial de movimientos de inventario y el backend con su base de datos.
-------------------------------------------------------------------------------------------------------------------------------------------
Tambien se agrego para publicar la pagina web utilize base44 o mejor dicho vercel para poder publicarla, antes de eso utilize en git bash
y hice una compilacion  utilizando el codigo:

cd frontend
npm run build

esto me genero una carpeta llamada dist que es

