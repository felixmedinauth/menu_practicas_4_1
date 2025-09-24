function mostrartareas(mes){
const tareas = {
septiembre: [
{texto: 'Html- css - js - Audio', url: 'https://misitio.com/ej-1'},
{texto: 'Html- css - js - Video', url: 'https://misitio.com/ej-2'}

],
octubre: [
{texto: 'Html- css - js - Multiples imagenes', url: 'https://misitio.com/ej-3'},
{texto: 'Html- css - js - Combinacion objetos', url: 'https://misitio.com/ej-4'}
],
noviembre: [
{texto: 'Html- css - js - Responsivos', url: 'https://misitio.com/ej-5'},
{texto: 'Html- css - js - Animaciones', url: 'https://misitio.com/ej-6'}

]

};
const lista = document.getElementById('lista-tareas');
lista.innerHTML = '';
lista.classList.add('oculto');

tareas[mes].forEach(tarea => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="${tarea.url}" target="_blank">${tarea.texto}</a>`;
    lista.appendChild(li);
});
lista.classList.remove('oculto');

}

function mostrarmensaje(){
const comentario = document.getElementById('comentario').value;
if (comentario.trim() === '') {
alert('Por favor, escribe un comentario antes de enviar');
} else {
alert('Gracias por tu retroalimentación');
document.getElementById('comentario').value = '';  
}
}

function ocultarLista(){
    const lista = document.getElementById('lista-tareas');
    lista.classList.add('oculto');
    lista.innerHTML = '';
}