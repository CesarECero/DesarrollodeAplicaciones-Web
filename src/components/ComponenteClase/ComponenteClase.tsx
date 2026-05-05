import './ComponenteClase.scss'

interface Props {
  titulo: string
  contenido: string
}

function ComponenteClase({ titulo, contenido }: Props) {
  return (
    <div className="componente-clase">
      <h3 className="componente-titulo">{titulo}</h3>
      <p className="componente-contenido">{contenido}</p>
    </div>
  )
}

export default ComponenteClase