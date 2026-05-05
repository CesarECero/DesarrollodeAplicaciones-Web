import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'
import { useMenuStore } from '../../store/menuStore'
import './Menu.scss'

function Menu() {
  const { activeTab, setActiveTab } = useMenuStore()

  return (
    <Navbar expand="md" className="app-navbar">
      <Container>
        <Navbar.Brand>
          <span className="react-icon">⚛</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav
            className="ms-auto"
            activeKey={activeTab}
            onSelect={(tab) => setActiveTab(tab || 'Goals')}
          >
            <Nav.Link
              eventKey="Tasks"
              className={activeTab === 'Tasks' ? 'nav-active' : ''}
            >
              Tareas
            </Nav.Link>
            <Nav.Link
              eventKey="Goals"
              className={activeTab === 'Goals' ? 'nav-active' : ''}
            >
              Metas
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Menu