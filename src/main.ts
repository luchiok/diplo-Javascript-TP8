// Llamo al formulario del archivo HTML
const contactForm_HTML = document.getElementById('alumnos-form') //Variable para llamar al formulario
const estado_HTML = document.getElementById('msjaviso') // Variable para llamar al texto de estado de formulario del index
console.log('Registro de eventos en consola:') 

if (contactForm_HTML) {
    contactForm_HTML.addEventListener('submit', (event) => {

      event.preventDefault()

      const form_HTML = event.target as HTMLFormElement

      // Llamamos al botón enviar
      const enviar_btn = form_HTML.querySelector('.enviar-btn') as HTMLButtonElement

      // Deshabilitamos botón
      enviar_btn.disabled = true
      enviar_btn.innerText = 'Enviando datos...'
      console.log('Enviando datos al servidor...')

      // Modificar mensaje simulando una carga.
      if (estado_HTML) {
        estado_HTML.textContent ='Enviando datos...'
        estado_HTML.style.backgroundColor = 'yellow'
          }

      // Obtener datos
      const nombreInput = form_HTML.querySelector('#nombre') as HTMLInputElement
      const apellidoInput = form_HTML.querySelector('#apellido') as HTMLInputElement
      const emailInput = form_HTML.querySelector('#email') as HTMLInputElement
      const materiaSelect =  form_HTML.querySelector('#materia') as HTMLSelectElement

      // Mostrar datos en la consola
      console.log('Nombre:', nombreInput.value)
      console.log('Apellido:', apellidoInput.value)
      console.log('Email:', emailInput.value)
      console.log('Materia Registrada:', materiaSelect.value)

      //Crea un elemento nuevo cuando se agrega un alumno
      const listaAlumnos = document.getElementById('lista-alumnos')
      if (listaAlumnos) {

      const nuevoAlumno = document.createElement('li')
      nuevoAlumno.innerHTML = `${nombreInput.value} ${apellidoInput.value} - ${materiaSelect.value}
      <button class="btnEliminar">Eliminar</button>`
      listaAlumnos.appendChild(nuevoAlumno)
      }


      // Simular carga 5000 
      setTimeout(
        () => {
          enviar_btn.disabled = false //vuelve a habilitar el boton
          enviar_btn.innerText = 'Enviar datos' //Vuelve al nombrre original
              if (estado_HTML) {

            estado_HTML.textContent = 'Registro completado!' //Confirma el registro y lo pone con fondo verde.
            estado_HTML.style.backgroundColor = 'green'
                    }
          console.log('Datos enviados al servidor')
        },

        5000
      )
    }
  )

} else {

  console.error('Formulario no encontrado')
}

// Delegación de eventos
const listaAlumnos = document.getElementById('lista-alumnos')

if (listaAlumnos) {
  listaAlumnos.addEventListener(
    'click',
    (event) => {
      const elemento = event.target as HTMLElement

      // Verificar botón eliminar
      if (
        elemento.classList.contains('btnEliminar')
      ) {
        // Eliminar alumno
        elemento.parentElement?.remove()

        console.log('Alumno eliminado')
      }
    }
  )
}