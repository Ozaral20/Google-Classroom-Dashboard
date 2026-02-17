import { Navbar, Button, Container } from 'react-bootstrap';

interface HeaderProps {
    toggleSidebar: () => void;
    sidebarExpanded: boolean;
}

function Header({ toggleSidebar }: HeaderProps) {
    return (
        <Navbar 
            bg="light" 
            expand="lg" 
            className="px-3"
            style={{ 
                position: 'fixed',top: 0,
                left: 0,right: 0,
                zIndex: 1100,
                height: '56px',
                borderBottom: '1px solid #dee2e6',
                backgroundColor: '#f8f9fa'
            }}
        >
            <Container fluid className="d-flex align-items-center h-100">
                <Button
                    variant="light"
                    onClick={toggleSidebar}
                    style={{ fontSize: '24px', border: 'none' }}
                >
                    ☰
                </Button>
                
                <Navbar.Brand href="#" className="d-flex align-items-center">
                    <img  
                        src="/logo.webp"  
                        width="40"  
                        height="40" 
                        className="d-inline-block align-top me-2"
                        alt="Logo"
                    />
                    <span className="fw-bold">Classroom</span>
                </Navbar.Brand>

                <div className="d-flex align-items-center ms-auto">
                    <Button variant="outline-primary" className="me-2 rounded-circle" style={{ width: '40px', height: '40px' }}>
                        +
                    </Button>

                    <Button variant="outline-secondary" className="me-2 rounded-circle" style={{ width: '40px', height: '40px', padding: '8px' }}>
                        <img src="/AppsIcon.webp" width={24} height={24} alt="Apps" />
                    </Button>

                    <img
                        src="/avatar.webp"
                        width={40}
                        height={40}
                        className="rounded-circle"
                        alt="Profile"
                        style={{ cursor: 'pointer', border: '2px solid #dee2e6' }}
                    />
                </div>
            </Container>
        </Navbar>
    );
}

export default Header;