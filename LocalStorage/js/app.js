// variables
const formulario = document.querySelector('#formulario');
const listaTweets = document.querySelector('#lista-tweets');
let tweets = [];

// eventListeners
eventListeners();

function eventListeners() {
    formulario.addEventListener('submit', agregarTweet);
    document.addEventListener('DOMContentLoaded',() => {
        tweets = JSON.parse(localStorage.getItem('tweets')) || [];
        crearHTML();
    });
};


// functions
function agregarTweet(event) {
    event.preventDefault();
    // textarea
    const tweet = document.querySelector('#tweet').value;
    // validacion
    if(tweet === '') {
        mensajeError('El tweet no puede estar vacio');
        return; // evita que se sigan ejecutando mas lineas de code
    };
    const tweetObj = {
        id : Date.now(),
        texto : tweet // puedo simplemente dejar tweet pero no me gusta esa sintaxis
    };
    // agregando tweets
    tweets = [...tweets, tweetObj];
    // una vez agregado creamos el HTML
    crearHTML();

    // reiniciar el formulario
    formulario.reset();
};

// mensaje de error
function mensajeError(error) {
    const mensaje = document.createElement('p');
    mensaje.textContent = error;
    mensaje.classList.add('error');

    // insertarlo en el contenido
    const contenido = document.querySelector('#contenido');
    contenido.appendChild(mensaje);
    setTimeout(() => {
        mensaje.remove();
    }, 3000);
};

// muestra un listado de los tweets
function crearHTML() {
    limpiarHTML();
    if(tweets.length > 0) {
        tweets.forEach((tweet) => {
            // crear boton de eliminar
            const btnDel = document.createElement('a');
            btnDel.classList.add('borrar-tweet');
            btnDel.innerText = 'X';
            btnDel.onclick = () => {
                borrarTweet(tweet.id);
            };
            // crear HTML y agregar boton
            const li = document.createElement('li');
            li.innerText = tweet.texto;
            li.appendChild(btnDel);
            listaTweets.appendChild(li);
        });
    }
    syncStorage();
};

// limpiar el HTML
function limpiarHTML() {
    while(listaTweets.firstChild) {
        listaTweets.removeChild(listaTweets.firstChild);
    }
};

// almacenar tweets en localStorage
function syncStorage() {
    localStorage.setItem('tweets', JSON.stringify(tweets));
};

// elimina un tweet
function borrarTweet(id) {
    tweets = tweets.filter( tweet => tweet.id !== id);
    crearHTML();
};