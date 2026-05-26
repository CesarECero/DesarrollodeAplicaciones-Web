import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss'

import Menu from './components/menu/menu.tsx'
import Form from './components/Form/Form.tsx'
import Item from './components/Item/Item.tsx'
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton.tsx'
import { useMenuStore } from './store/menuStore.ts' 
import {useGoalStore} from './store/goalStore'
import {useTaskStore} from './store/taskStore'

function App() {
  const { activeTab } = useMenuStore()
  const { goals } = useGoalStore()
  const { tasks } = useTaskStore()

  const items = activeTab === 'Goals' ? goals : tasks


  
  return (
    <>
      <Menu />
      <Container fluid className="main-wrapper">
        <Container>
          <Row className="main-row">
            <Col md={4} className="form-col order-md-1 order-2">
              <Form />
            </Col>
            <Col md={8} className="goals-col order-md-2 order-1">
              <div className="goals-list">
                {items.length === 0 && (
                  <p className="text-muted text-center mt-4">
                    No hay {activeTab === 'Goals' ? 'goals' : 'tasks'} aún.
                  </p>
                )}
                {items.map((item) => (
                  <Item
                    key={item._id}
                    _id={item._id}
                    name={item.name}
                    description={item.description}
                    duedate={item.duedate}
                  />
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
      <AddingMobileButton />
    </>
  )
}

export default App