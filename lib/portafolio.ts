export const perfil = {
  nombre: 'Nairielys Esther',
  apellido: 'Acevedo',
  grupo: 'Universitaria',
  rol: 'Estudiante y Madre',
  correo: '2024-0301@unad.edu.do',
  retrato: '/img/Nairielys1.0.png',
  sobreMi:
    'Mujer y madre de 26 años, apasionada y motivada por un profundo deseo de superación. Estudiante de Psicología clínica inpulsada por la vocacion y servicio del deseo de comprender y acompañar a los demás, mientras cultivo dia a dia mi propio crecimiento para ser cada vez mejor persona y madre. Alguna cosas que me gustan hacer:',
  materias: ['Comer', 'Salir', 'Disfrutar', 'Pasar tiempo en familia'],
  datos: [
    { valor: '9', etiqueta: 'Trabajos entregados' },
    { valor: '', etiqueta: '' },
    { valor: '2026', etiqueta: 'Ciclo universitario' },
  ],
}

export type Tema = 'bordo' | 'cream' | 'ink'

export type Trabajo = {
  titulo: string
  etiqueta: string
  tema: Tema
  descripcion: string
  imagen?: string
  textoGrande?: string
}

export const trabajos: Trabajo[] = [
  {
    titulo: 'Tarea 3',
    etiqueta: '02 de Octubre',
    tema: 'ink',
    imagen: 'trabajos/Tarea 3 sin fondo.png',
    descripcion:
      'Tarea 3: En esta actividad nos autoaplicamos la prueba 16FP-A con el propósito de conocer y explorar nuestros rasgos de personalidad. Posteriormente, elaboramos un informe con los resultados obtenidos.',
  },
  {
    titulo: 'TAREA 5',
    etiqueta: ' 27 de Octubre',
    tema: 'bordo',
    imagen: 'trabajos/Tarea 5 sin fondo.png',
    descripcion:
      'Tarea 5: En esta tarea nos autoaplicamos el Inventario Multifásico de Personalidad de Minnesota (MMPI) y, a partir de los resultados, realizamos un informe con su respectivo análisis.',
  },
  {
    titulo: 'TRABAJO ÁULICO 1',
    etiqueta: '15 de Septiembre',
    tema: 'cream',
    imagen: 'trabajos/Aulico 1 sin fondo.png',
    descripcion:
      'Trabajo áulico 1: Durante esta actividad elaboramos en el aula nuestra propia batería de pruebas psicológicas, la cual posteriormente debíamos subir a la plataforma.',
  },
  {
    titulo: 'TRABAJO ÁULICO 2',
    etiqueta: '24 de Septiembre ',
    tema: 'ink',
    imagen: 'trabajos/Aulico 2 sin fondo.png',
    descripcion:
      'Trabajo áulico 2: En esta actividad trabajamos con el informe correspondiente a la prueba 16FP-A, el cual debíamos completar y subir a la plataforma.',
  },
  {
    titulo: 'TRABAJO ÁULICO 3',
    etiqueta: '02 de Octubre ',
    tema: 'cream',
    imagen: 'trabajos/Aulico 3 sin fondo.png',
    descripcion:
      'Trabajo áulico 3: En este trabajo aplicamos las pruebas CAP-ADO y CAP-ADU, para luego elaborar los informes correspondientes a cada una.',
  },
  {
    titulo: 'TRABAJO ÁULICO 4',
    etiqueta: '14 de Octubre',
    tema: 'bordo',
    imagen: 'trabajos/Aulico 4 sin fondo.png',
    descripcion:
      'Trabajo áulico 4: La maestra nos proporcionó los resultados de un sujeto de prueba para que, durante la clase, pudiéramos desglosarlos y realizar su análisis e interpretación con la prueba MMPI.',
  },
   {
    titulo: 'TRABAJO ÁULICO 4.1',
    etiqueta: '25 de Octubre',
    tema: 'bordo',
    imagen: 'trabajos/Aulico 4.1 sin fondo.png',
    descripcion:
      'Trabajo áulico 4.1: En esta actividad continuamos trabajando con el sujeto de prueba, enfocándonos en completar la parte que había quedado pendiente del análisis del MMPI.',
  },
  {
   titulo: 'TRABAJO ÁULICO 6',
    etiqueta: '17 de Noviembre',
    tema: 'bordo',
    imagen: 'trabajos/Aulico 6 sin fondo.png',
    descripcion:
    'Trabajo áulico 6: Durante esta clase la maestra nos proporcionó diferentes inventarios y escalas que debíamos completar y posteriormente subir a la plataforma.',
  },
  {
   titulo: 'TRABAJO ÁULICO 7',
    etiqueta: '04 de Diciembre',
    tema: 'bordo',
    imagen: 'trabajos/Aulico 7 sin fondo.png',
    descripcion:
    'Trabajo áulico 7: En esta actividad realizamos nuevamente el ejercicio de completar los inventarios y escalas proporcionados por la maestra, siguiendo el mismo procedimiento de la clase anterior.',
  },
]
