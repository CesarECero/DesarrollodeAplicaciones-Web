import Button from 'react-bootstrap/Button'
import { useMenuStore } from '../../store/menuStore'
import './AddingMobileButton.scss'

function AddingMobileButton() {
  const { activeTab } = useMenuStore()

  return (
    <div className="mobile-fab d-md-none">
      <Button className="btn-fab">
        + {activeTab === 'Goals' ? 'Add Goal' : 'Add Task'}
      </Button>
    </div>
  )
}

export default AddingMobileButton