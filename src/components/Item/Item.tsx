import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import { useGoalStore } from '../../store/goalStore'
import { useTaskStore } from '../../store/taskStore'
import { useMenuStore } from '../../store/menuStore'
import './Item.scss'

interface ItemProps {
  _id: string
  name: string
  description: string
  duedate: string
}

function Item({ _id, name, description, duedate }: ItemProps) {
  const { activeTab } = useMenuStore()
  const { removeGoal } = useGoalStore()
  const { removeTask } = useTaskStore()


  const handleRemove = () => {
    activeTab === 'Goals' ? removeGoal ({ _id, name, description, duedate: duedate }) : removeTask({ _id, name, description, duedate: duedate })
  }


  return (
    <Card className={`goal-card ${activeTab === 'Tasks' ? 'task-card' : ''}`}>
      <Card.Body>
        <p className="goal-field-label">Nombre</p>
        <p className="goal-field-value">{name}</p>

        <p className="goal-field-label">Descripción</p>
        <p className="goal-field-value">{description}</p>

        <p className="goal-field-label">
          Fecha Límite: <span className="goal-field-value">{duedate}</span>
        </p>

        <Button className="btn-remove" onClick={handleRemove}>
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  )
}

export default Item