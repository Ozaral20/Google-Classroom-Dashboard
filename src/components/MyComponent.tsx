import {Button} from 'react-bootstrap';
import { Card } from 'react-bootstrap';
function MyComponent() {
  return (
    <div className="text-center mt-5">
      <h2>My Component</h2>
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="success">Success Button</Button>
      <Button variant="danger">Danger Button</Button>
      <Button variant="warning">Warning Button</Button>

      <Card className="mt-4" style={{ width: '18rem', margin: '0 auto' }}>
        <Card.Body>Card Title
        </Card.Body>
        <Card.Text>
            This is a simple card component using React Bootstrap.
        </Card.Text>
    </Card>
              <Card className="mt-4" style={{ width: '18rem', margin: '0 auto' }}>
        <Card.Body>Card Title 2
        </Card.Body>
        <Card.Text>
            This is a simple card component using React Bootstrap.
        </Card.Text>
        
        </Card>
    </div>
  );
}
export default MyComponent;