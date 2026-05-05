import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import { useGoalStore } from '../../store/goalStore'
import { useTaskStore } from '../../store/taskStore'
import { useMenuStore } from '../../store/menuStore'
import './Item.scss'

interface ItemProps {
  id: number
  name: string
  description: string
  dueDate: string
}

function Item({ id, name, description, dueDate }: ItemProps) {
  const { activeTab } = useMenuStore()
  const { removeGoal } = useGoalStore()
  const { removeTask } = useTaskStore()

  const handleRemove = () => {
    activeTab === 'Goals' ? removeGoal(id) : removeTask(id)
  }

  return (
    <Card className={`goal-card ${activeTab === 'Tasks' ? 'task-card' : ''}`}>
      <Card.Body>
        <p className="goal-field-label">Nombre</p>
        <p className="goal-field-value">{name}</p>

        <p className="goal-field-label">Descripción</p>
        <p className="goal-field-value">{description}</p>

        <p className="goal-field-label">
          Fecha Límite: <span className="goal-field-value">{dueDate}</span>
        </p>

        <Button className="btn-remove" onClick={handleRemove}>
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  )
}

export default Item