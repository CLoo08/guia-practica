// This is a simple API endpoint simulation
export async function get(context) {
  const faculty = context.query.faculty || 'Facultad de Sistemas Computacionales';
  let content = '';

  // Simulate different content based on faculty selection.
  switch(faculty) {
    case 'Facultad de Sistemas Computacionales':
      content = `<div><h2>Contenido para Sistemas Computacionales</h2><p>Detalles del anteproyecto para Sistemas.</p></div>`;
      break;
    case 'Facultad de Ciencias y Tecnología':
      content = `<div><h2>Contenido para Ciencias y Tecnología</h2><p>Detalles del anteproyecto para Ciencias y Tecnología.</p></div>`;
      break;
    case 'Facultad de Ingeniería Civil':
      content = `<div><h2>Contenido para Ingeniería Civil</h2><p>Detalles del anteproyecto para Ingeniería Civil.</p></div>`;
      break;
    case 'Facultad de Ingeniería Eléctrica':
      content = `<div><h2>Contenido para Ingeniería Eléctrica</h2><p>Detalles del anteproyecto para Ingeniería Eléctrica.</p></div>`;
      break;
    case 'Facultad de Ingeniería Industrial':
      content = `<div><h2>Contenido para Ingeniería Industrial</h2><p>Detalles del anteproyecto para Ingeniería Industrial.</p></div>`;
      break;
    case 'Facultad de Ingeniería Mecánica':
      content = `<div><h2>Contenido para Ingeniería Mecánica</h2><p>Detalles del anteproyecto para Ingeniería Mecánica.</p></div>`;
      break;
    default:
      content = `<div><h2>Contenido General</h2><p>Detalles generales del anteproyecto.</p></div>`;
  }
  return {
    body: content
  };
}
