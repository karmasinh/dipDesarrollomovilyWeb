document.addEventListener('DOMContentLoaded', function() {
    //reto 1
    const botonMagico = document.getElementById('btn-magico');
    const parrafoMensaje = document.getElementById('mensaje');
    if (botonMagico && parrafoMensaje) {
        botonMagico.addEventListener('click', function(evento) {
            console.log('se hizo click en el boton magico', evento.type);
            parrafoMensaje.textContent = 'Hola DOM !';
        });
    } else {
        console.warn('no hay elementos para el boton magico');
    }

    //reto 2
    const botonTema = document.getElementById('btn-tema');
    const cuerpo = document.body;
    if (botonTema && cuerpo) {
        botonTema.addEventListener('click', function() {
            cuerpo.classList.toggle('tema-oscuro');  
            const activado = cuerpo.classList.contains('tema-oscuro');
            console.log(`modo oscuro ${activado ? 'encendido' : 'apagado'}`);
        });
    } else {
        console.warn('no se encontro el boton del tema o el body');
    }

    //reto 3
    const inputTarea = document.getElementById('tarea');
    const botonAgregar = document.getElementById('btn-agregar');
    const listaul = document.getElementById('lista');

    function agregarNuevaTarea() {
        if (!inputTarea || !listaul) return;
        let texto = inputTarea.value.trim();

        if (texto === "") {
            inputTarea.style.borderColor = '#ef4444';
            setTimeout(() => {
                if (inputTarea) inputTarea.style.borderColor = ''; 
            }, 800);
            console.warn('se intento agregar tarea vacia, se ignora');
            return; 
        }

        const nuevoli = document.createElement('li');
        nuevoli.textContent = texto;
        listaul.appendChild(nuevoli);   

        inputTarea.value = '';
        nuevoli.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        console.log(`tarea agregada: "${texto}"`);
    }

    
    if (botonAgregar) {
        botonAgregar.addEventListener('click', agregarNuevaTarea);
    }

    
    if (inputTarea) {
        inputTarea.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                agregarNuevaTarea();
            }
        });
    }
});