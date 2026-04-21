import { useState } from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

const SAMPLE_GOALS = [
  {
    id: 1,
    name: "Proyecto de Curso de desarrollo web",
    description: "Elaborar un proyecto de curso de desarrollo web.",
    dueDate: "25/05/2026",
  },
  {
    id: 2,
    name: "Examen parcial 1",
    description: "Realizar el examen parcial 1 del curso de desarrollo web.",
    dueDate: "04/05/2026",
  },
  {
    id: 3,
    name: "Subir Actividad 1",
    description: "Responder el 100 en el GES correspondiente a la actividad 1.",
    dueDate: "20/04/2026",
  },
  {
    id: 4,
    name: "examen final",
    description: "Realizar el examen final del curso de desarrollo web antes de la fecha límite.",
    dueDate: "25/05/2026",
  },
];

export default function App() {
  const [goals, setGoals] = useState(SAMPLE_GOALS);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [activeTab, setActiveTab] = useState("Goals");

  const addGoal = () => {
    if (!name.trim()) return;
    setGoals([
      ...goals,
      { id: Date.now(), name, description, dueDate },
    ]);
    setName("");
    setDescription("");
    setDueDate("");
  };

  const removeGoal = (id) => setGoals(goals.filter((g) => g.id !== id));

  return (
    <>
      <Navbar expand="md" className="app-navbar">
        <Container>
          <Navbar.Brand className="navbar-brand-icon">
            <span className="react-icon">⚛</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="ms-auto" activeKey={activeTab} onSelect={setActiveTab}>
              <Nav.Link eventKey="Tasks" className={activeTab === "Tasks" ? "nav-active" : ""}>
                Tasks
              </Nav.Link>
              <Nav.Link eventKey="Goals" className={activeTab === "Goals" ? "nav-active" : ""}>
                Goals
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="main-wrapper">
        <Container>
          <Row className="main-row">
            {/* Columna izquierda: formulario */}
            <Col md={4} className="form-col order-md-1 order-2">
              <div className="form-panel">
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder=""
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder=""
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Due date</Form.Label>
                  <Form.Control
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </Form.Group>
                <div className="d-grid">
                  <Button className="btn-add-goal" onClick={addGoal}>
                    ADD GOAL
                  </Button>
                </div>
              </div>
            </Col>

            {/* Columna derecha: lista de goals */}
            <Col md={8} className="goals-col order-md-2 order-1">
              <div className="goals-list">
                {goals.map((goal) => (
                  <Card key={goal.id} className="goal-card">
                    <Card.Body>
                      <p className="goal-field-label">Name</p>
                      <p className="goal-field-value">{goal.name}</p>
                      <p className="goal-field-label">Description</p>
                      <p className="goal-field-value">{goal.description}</p>
                      <p className="goal-field-label">Due Date: <span className="goal-field-value">{goal.dueDate}</span></p>
                      <Button
                        className="btn-remove"
                        onClick={() => removeGoal(goal.id)}
                      >
                        Remove
                      </Button>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
    </>
  );
}