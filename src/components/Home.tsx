import { Card, Container, Row, Col } from 'react-bootstrap';
import './Home.css';

function Home() {
    const classes = [
        {
            id: 1,
            title: "ACE OJT 20-21",
            time: "2:00pm to 4:00pm",
            teacher: "akhm",
            headerColor: "#4285f4",
           
        },
        {
            id: 2,
            title: "OJT (20-21)",
            teacher: "San Mie Htay",
            headerColor: "#7B68EE",
            classCode: "S"
        },
        {
            id: 3,
            title: "OJT-20(SE) Batch-20",
            teacher: "Thidar Moe",
            headerColor: "#32CD32"
        },
        {
            id: 4,
            title: "AI JWD - 64 Batch - 64",
            teacher: "May Zwei",
            headerColor: "#FFA500"
        }
    ];

    return (
        <Container fluid className="mt-4">
            <Row>
                {classes.map((classItem, index) => (
                    <Col lg={4} md={6} sm={12} className="mb-4" key={index}>
                        <Card className="class-card h-100">
                            
                            <div 
                                className="card-header-color" 
                                style={{ backgroundColor: classItem.headerColor }}
                            ></div>
                            <div className="profile-container">
                                <img 
                                    src="/avatar.webp"
                                    alt="profile"
                                    className="profile-image"
                                />
                            </div>

                            <Card.Body className="card-body-content">
                                <Card.Title className="class-title">
                                    {classItem.title}
                                </Card.Title>
                                
                                {classItem.time && (
                                    <Card.Text className="class-time">
                                        {classItem.time}
                                    </Card.Text>
                                )}
                                
                                <Card.Text className="teacher-name">
                                    {classItem.teacher}
                                </Card.Text>
  
                                
                                {classItem.classCode && (
                                    <div className="class-code-badge">
                                        {classItem.classCode}
                                    </div>
                                )}
                            </Card.Body>

                            
                            <Card.Footer className="card-footer-icons">
                                <div className="d-flex justify-content-end align-items-center" style={{ gap: '40px' }}>
                                    <i className="bi bi-person footer-icon"></i>
                                    <i className="bi bi-folder footer-icon"></i>
                                    <i className="bi bi-three-dots-vertical footer-icon"></i>
                                </div>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default Home;