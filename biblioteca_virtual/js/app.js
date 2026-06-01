const libros=[
{id:1,titulo:'Fundamentos de HTML5',autor:'María Torres',categoria:'Desarrollo Web',descripcion:'Libro introductorio sobre estructura HTML, etiquetas semánticas y buenas prácticas.'},
{id:2,titulo:'CSS Moderno y Responsive',autor:'Carlos Ramos',categoria:'Diseño Web',descripcion:'Guía práctica para crear interfaces atractivas con Flexbox, Grid y media queries.'},
{id:3,titulo:'JavaScript desde Cero',autor:'Ana Quispe',categoria:'Programación',descripcion:'Aprende variables, funciones, eventos, DOM y almacenamiento local.'},
{id:4,titulo:'Bootstrap 5 Aplicado',autor:'Luis Fernández',categoria:'Frameworks',descripcion:'Uso de componentes Bootstrap para crear páginas web rápidas y adaptables.'},
{id:5,titulo:'React para Principiantes',autor:'Juan Medina',categoria:'Frameworks',descripcion:'Introducción a componentes, props, estados y renderizado de interfaces.'},
{id:6,titulo:'Bases de Datos para Web',autor:'Rosa Salas',categoria:'Base de Datos',descripcion:'Conceptos de modelado, tablas, consultas SQL y conexión con sistemas web.'}
];

const listaLibros=document.getElementById('listaLibros');
const buscador=document.getElementById('buscador');
const listaFavoritos=document.getElementById('listaFavoritos');
const modalLibro=new bootstrap.Modal(document.getElementById('modalLibro'));

function obtenerFavoritos(){return JSON.parse(localStorage.getItem('favoritosBiblioteca'))||[];}
function guardarFavoritos(favoritos){localStorage.setItem('favoritosBiblioteca',JSON.stringify(favoritos));}

function renderLibros(datos){
 listaLibros.innerHTML='';
 if(datos.length===0){listaLibros.innerHTML='<div class="sin-resultados">No se encontraron libros.</div>';return;}
 datos.forEach(libro=>{
  listaLibros.innerHTML+=`
  <div class="col-md-4">
    <div class="card libro-card">
      <div class="libro-portada">📘</div>
      <div class="card-body">
        <span class="badge badge-categoria mb-2">${libro.categoria}</span>
        <h5 class="card-title fw-bold">${libro.titulo}</h5>
        <p class="card-text"><strong>Autor:</strong> ${libro.autor}</p>
        <button class="btn btn-outline-primary btn-sm" onclick="verDetalle(${libro.id})">Ver detalle</button>
        <button class="btn btn-warning btn-sm btn-favorito" onclick="agregarFavorito(${libro.id})">⭐ Favorito</button>
      </div>
    </div>
  </div>`;
 });
}

function verDetalle(id){
 const libro=libros.find(l=>l.id===id);
 document.getElementById('modalTitulo').textContent=libro.titulo;
 document.getElementById('modalContenido').innerHTML=`
 <p><strong>Autor:</strong> ${libro.autor}</p>
 <p><strong>Categoría:</strong> ${libro.categoria}</p>
 <p>${libro.descripcion}</p>
 <button class="btn btn-primary">Leer libro</button>
 <button class="btn btn-success">Descargar PDF</button>`;
 modalLibro.show();
}

function agregarFavorito(id){
 const favoritos=obtenerFavoritos();
 if(!favoritos.includes(id)){favoritos.push(id);guardarFavoritos(favoritos);mostrarFavoritos();alert('Libro agregado a favoritos');}
 else{alert('Este libro ya está en favoritos');}
}

function eliminarFavorito(id){
 const favoritos=obtenerFavoritos().filter(f=>f!==id);
 guardarFavoritos(favoritos);mostrarFavoritos();
}

function mostrarFavoritos(){
 const favoritos=obtenerFavoritos();
 const librosFavoritos=libros.filter(l=>favoritos.includes(l.id));
 listaFavoritos.innerHTML='';
 if(librosFavoritos.length===0){listaFavoritos.innerHTML='<p class="text-center text-muted">Aún no agregaste libros favoritos.</p>';return;}
 librosFavoritos.forEach(libro=>{
  listaFavoritos.innerHTML+=`
  <div class="col-md-4"><div class="card libro-card"><div class="card-body">
  <h5 class="fw-bold">${libro.titulo}</h5><p>${libro.autor}</p>
  <button class="btn btn-danger btn-sm" onclick="eliminarFavorito(${libro.id})">Eliminar</button>
  </div></div></div>`;
 });
}

buscador.addEventListener('input',()=>{
 const texto=buscador.value.toLowerCase();
 const filtrados=libros.filter(l=>l.titulo.toLowerCase().includes(texto)||l.autor.toLowerCase().includes(texto)||l.categoria.toLowerCase().includes(texto));
 renderLibros(filtrados);
});

document.getElementById('formContacto').addEventListener('submit',e=>{
 e.preventDefault();
 const nombre=document.getElementById('nombre').value.trim();
 const correo=document.getElementById('correo').value.trim();
 const mensaje=document.getElementById('mensaje').value.trim();
 const respuesta=document.getElementById('respuestaFormulario');
 if(nombre===''||correo===''||mensaje===''){respuesta.textContent='Complete todos los campos.';respuesta.className='mt-3 fw-bold text-center text-danger';return;}
 respuesta.textContent='Mensaje enviado correctamente. Gracias por contactarnos.';respuesta.className='mt-3 fw-bold text-center text-success';
 e.target.reset();
});

renderLibros(libros);mostrarFavoritos();
