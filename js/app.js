//Selectores
const mascotaInput = document.querySelector('#mascota')
const propietarioInput = document.querySelector('#propietario')
const telefonoInput = document.querySelector('#telefono')
const fechaeInput = document.querySelector('#fecha')
const horaInput = document.querySelector('#hora')
const sintomasInput = document.querySelector('#sintomas')

const formulario = document.querySelector('#nueva-cita')
const formualrioInput = document.querySelector('#nueva-cita input[type="submit"]')

const contenedorCitas = document.querySelector('#citas')



//Eventos

// mascotaInput.addEventListener('change', (e) => {
//      console.log(e.target.name) <-- SOLO TRAE EL NOMBRE DEL CAMPO NAME EN HTML
//     //Target muestra el HTML de donde estas escribiendo
//     citaObj.mascota = e.target.value;
// })

mascotaInput.addEventListener('change', datosCita);
propietarioInput.addEventListener('change', datosCita);
telefonoInput.addEventListener('change', datosCita);
fechaeInput.addEventListener('change', datosCita);
horaInput.addEventListener('change', datosCita);
sintomasInput.addEventListener('change', datosCita);
formulario.addEventListener('submit', submitCita)

let editando = false;

//CREACION DE OBJETO de cita

const citaObj = {
    id: generarId(),
    mascota: '',
    propietario: '',
    telefono: '',
    fecha: '',
    hora: '',
    sintomas: ''
}

//CLASES


class Notificacion {
    constructor({ texto, tipo }) {
        this.texto = texto,
        this.tipo = tipo
    }

    mostrar() {
        //CREAR LA NOTIFICACION
        const alerta = document.createElement('div');
        alerta.classList.add(
            'text-center', 'w-full', 'p-3', 'text-white', 'my-5',
            'alert', 'uppercase', 'font-bold', 'text-sm'
        );

        //ELIMINAR ALERTAS DUPLICADAS
        const alertaPRevia = document.querySelector('.alert')

        //HAY DOS FORMAS

        // if (alertaPRevia) {
        //     alertaPRevia.remove()
        // }
        
        //EL SIGNO ? PREGUNTA, SI EXISTE LA ALARTA, LA REMUEVE
        alertaPRevia?.remove()


        //SI ES DE TIPO ERROR, AGREGAR UNA CLASE
        this.tipo === 'error'
            ? alerta.style.backgroundColor = '#ef4444' // rojo
            : alerta.style.backgroundColor = '#22c55e'; // verde

        
        //MENSAJE DE ERROR
        alerta.textContent = this.texto

        //INSERTARLO EN EL DOM
        formulario.parentElement.insertBefore(alerta, formulario);

        //QUIRAR DESPUES DE 5 SEGUNDOS
        setTimeout(() => {
            alerta.remove()
        }, 5000);
    };
}

class AdminCitas {
    constructor() {
        this.citas = []
    }

    agregar(cita) {
        this.citas = [...this.citas, cita]
        this.mostrar()
    }

    editar(citaActualizada) {
        this.citas = this.citas.map(cita => cita.id === citaActualizada.id ? citaActualizada : cita)
        this.mostrar()
    }

    eliminar(id) {
        this.citas = this.citas.filter(cita => cita.id !== id)
        this.mostrar();
    }

    mostrar() {
        //Limpiar el HTML
        while (contenedorCitas.firstChild) {
            contenedorCitas.removeChild(contenedorCitas.firstChild)
        }

        //GENERANDO LAS CITAS
        this.citas.forEach(cita => {
            const divCita = document.createElement('div');
            divCita.classList.add('mx-5', 'my-10', 'bg-white', 'shadow-md', 'px-5', 'py-10' ,'rounded-xl', 'p-3');

            const paciente = document.createElement('p');
            paciente.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            paciente.innerHTML = `<span class="font-bold uppercase">Paciente: </span> ${cita.mascota}`;

            const propietario = document.createElement('p');
            propietario.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            propietario.innerHTML = `<span class="font-bold uppercase">Propietario: </span> ${cita.propietario}`;

            const telefono = document.createElement('p');
            telefono.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            telefono.innerHTML = `<span class="font-bold uppercase">Telefono: </span> ${cita.telefono}`;

            const fecha = document.createElement('p');
            fecha.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            fecha.innerHTML = `<span class="font-bold uppercase">Fecha: </span> ${cita.fecha}`;

            const hora = document.createElement('p');
            hora.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            hora.innerHTML = `<span class="font-bold uppercase">Hora: </span> ${cita.hora}`;

            const sintomas = document.createElement('p');
            sintomas.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            sintomas.innerHTML = `<span class="font-bold uppercase">Síntomas: </span> ${cita.sintomas}`;


            const btnEditar = document.createElement('button');
            btnEditar.classList.add('py-2', 'px-10', 'bg-indigo-600', 'hover:bg-indigo-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2', 'boton-editar');
            btnEditar.innerHTML = 'Editar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>'

            const clone = structuredClone(cita)
            btnEditar.onclick = () => {
                cargarEdicion(clone);
            }

            const btnEliminar = document.createElement('button');
            btnEliminar.classList.add('py-2', 'px-10', 'bg-red-600', 'hover:bg-red-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2');
            btnEliminar.innerHTML = 'Eliminar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'

            btnEliminar.onclick = () => this.eliminar(cita.id);
            

            const contenedorBotones = document.createElement('div')
            contenedorBotones.classList.add('flex', 'justify-between', 'mt-10');
            contenedorBotones.appendChild(btnEditar);
            contenedorBotones.appendChild(btnEliminar);
            
            // Agregar al HTML
            divCita.appendChild(paciente);
            divCita.appendChild(propietario);
            divCita.appendChild(fecha);
            divCita.appendChild(hora);
            divCita.appendChild(sintomas);
            divCita.appendChild(contenedorBotones);
            contenedorCitas.appendChild(divCita);
        });    
    }
}

//FUNCIONES

function datosCita(e) {
    citaObj[e.target.name] = e.target.value;
}

const citas = new AdminCitas()

function submitCita(e) {
    e.preventDefault();
    // const { mascota, propietario, telefono, fecha, hora, sintomas } = citaObj
    // if (mascota.trim() === '' || propietario.trim() === '' || telefono.trim() === '' || fecha.trim() === '') {

    //     return;
    // }
    //ESTA FORMA IGUAL ES VALIDA PARA VALIDAR TODOS LOS CAMPOS DE UIN OBJETO
    if (Object.values(citaObj).some(valor => valor.trim() === '')) {
        const notificacion = new Notificacion({
            texto: 'Todos los campos son olbigatorios',
            tipo: 'error'
        });
        notificacion.mostrar();
        return;
    }

    if (editando) {
        citas.editar({ ...citaObj })
        const notificacion = new Notificacion({
                texto: 'Guardado Correctamente',
                tipo: 'exito'
            });
        notificacion.mostrar();
    } else {
        //LO QUE SE HACE, ES QUE ANTES DE ALMACENAR, SE PASA UNA COPIA, PARA NO REESCRIBIR EL OBJETO
        citas.agregar({ ...citaObj })
        const notificacion = new Notificacion({
                texto: 'Mascota Registrada',
                tipo: 'exito'
            });
        notificacion.mostrar();
    }
    //vacia el formulario
    formulario.reset();
    //elimina los datos en memoria del formuilario
    reiniciarObjetoCita();

    formualrioInput.value = 'Crear Cita';
    editando = false;
}

function reiniciarObjetoCita() {
    //reiniciar el objeto

    //EXISTEN DOS FORMAS
    // citaObj.id = generarId()
    // citaObj.mascota = ''
    // citaObj.propietario = ''
    // citaObj.telefono = ''
    // citaObj.fecha = ''
    // citaObj.hora = ''
    // citaObj.sintomas = ''

    Object.assign(citaObj, {
        id: generarId(),
        mascota: '',
        propietario: '',
        telefono: '',
        fecha: '',
        hora: '',
        sintomas: ''
    });
}

function generarId() {
    return Math.random().toString(36).substring(2) + Date.now()
}

function cargarEdicion(cita) {
    Object.assign(citaObj, cita)

    mascotaInput.value = cita.mascota
    propietarioInput.value = cita.propietario
    telefonoInput.value = cita.telefono
    fechaeInput.value = cita.fecha
    horaInput.value = cita.hora
    sintomasInput.value = cita.sintomas

    editando = true;

    formualrioInput.value = 'Guardar cambios'
}
