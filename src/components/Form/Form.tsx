import { useState } from 'react'
import FormBs from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import { useGoalStore } from '../../store/goalStore'
import { useTaskStore } from '../../store/taskStore'
import { useMenuStore } from '../../store/menuStore'

function Form() {
  const { activeTab } = useMenuStore()
  const { addGoal } = useGoalStore()
  const { addTask } = useTaskStore()
  
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = () => {
    if (!name.trim()) return
    const item = { _id: Date.now().toString(), name, description, duedate: dueDate }
    activeTab === 'Goals' ? addGoal(item) : addTask(item)
    setName('')
    setDescription('')
    setDueDate('')
  }

  return (
    <div className="form-panel">
      <FormBs.Group className="mb-3">
        <FormBs.Label>Name</FormBs.Label>
        <FormBs.Control
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FormBs.Group>
      <FormBs.Group className="mb-3">
        <FormBs.Label>Description</FormBs.Label>
        <FormBs.Control
          as="textarea"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </FormBs.Group>
      <FormBs.Group className="mb-4">
        <FormBs.Label>Due date</FormBs.Label>
        <FormBs.Control
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </FormBs.Group>
      <div className="d-grid">
        <Button className="btn-add-goal" onClick={handleSubmit}>
          {activeTab === 'Goals' ? 'ADD GOAL' : 'ADD TASK'}
        </Button>
      </div>
    </div>
  )
}

export default Form