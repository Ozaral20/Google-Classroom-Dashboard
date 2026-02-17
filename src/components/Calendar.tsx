import { Container, Row, Col, Dropdown} from 'react-bootstrap';
import { useState } from 'react';
import './Calendar.css';

function Calendar() {
   
    const today = new Date();
    
    const currentDay = today.getDate();

    
    const [selectedClass, setSelectedClass] = useState('All classes');

    
    const classList = [
        'All classes',
        'ACE OJT 20-21',
        'OJT (20-21)',
        'OJT-20(SE) Batch-20',
        'AI JWD - 64 Batch - 64'
    ];

   
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
   
    const weekDates = [15, 16, 17, 18, 19, 20, 21];

    
    const isToday = (date: number) => {
        return date === currentDay;
    };

    return (
        <Container fluid className="calendar-container mt-4">
           
            <Row className="mb-4 align-items-center">
                <Col>
                    <h2 className="calendar-title">
                        Classroom <span className="text-muted mx-2"></span> Calendar
                    </h2>
                </Col>
                <Col xs="auto">
                    <Dropdown>
                        <Dropdown.Toggle variant="outline-secondary" id="class-dropdown">
                            {selectedClass}
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                            {classList.map((className, index) => (
                                <Dropdown.Item 
                                    key={index}
                                    onClick={() => setSelectedClass(className)}
                                    active={selectedClass === className}
                                >
                                    {className}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>
                </Col>
            </Row>

           
            <Row className="week-header mb-2">
                {weekDays.map((day, index) => (
                    <Col key={index} className="text-center">
                        <div className="day-name">{day}</div>
                        <div className={`day-date ${isToday(weekDates[index]) ? 'today' : ''}`}>
                            {weekDates[index]}
                        </div>
                    </Col>
                ))}
            </Row>

           
            
        </Container>
    );
}

export default Calendar;