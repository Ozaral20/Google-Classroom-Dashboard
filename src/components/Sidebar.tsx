import { Nav } from 'react-bootstrap';

interface SidebarProps {
    onTabChange: (tab: string) => void;
    activeTab: string;
    expanded: boolean;
}

function Sidebar({ onTabChange, activeTab, expanded }: SidebarProps) {
    const handleTabClick = (tab: string) => {
        onTabChange(tab);
    };

    return (
        <Nav 
            className="flex-column bg-light"
            style={{ 
                width: expanded ? '250px' : '80px',
                padding: expanded ? '20px' : '20px 5px',
                gap: expanded ? '20px' : '10px',
                position: 'fixed',
                top: '56px',
                left: 0,
                height: 'calc(100vh - 56px)',
                zIndex: 1000,
                backgroundColor: '#f8f9fa',
                borderRight: '1px solid #dee2e6',
                overflowX: 'hidden',
                overflowY: 'auto',
                transition: 'width 0.3s ease, padding 0.3s ease'
            }}
        >
            <Nav.Link 
                onClick={() => handleTabClick('home')}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: expanded ? 'flex-start' : 'center',
                    padding: expanded ? '10px 15px' : '10px 0',
                    color: activeTab === 'home' ? '#164780' : '#333',
                    backgroundColor: activeTab === 'home' ? '#a3cdf7' : 'transparent',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap'
                }}
            >
                <i className="bi bi-house-door-fill" style={{ fontSize: '1.5rem' }}></i>
                {expanded && <span className="ms-3">Home</span>}
            </Nav.Link>
            
            <Nav.Link 
                onClick={() => handleTabClick('calendar')}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: expanded ? 'flex-start' : 'center',
                    padding: expanded ? '10px 15px' : '10px 0',
                    color: activeTab === 'calendar' ? '#164780' : '#333',
                    backgroundColor: activeTab === 'calendar' ? '#a3cdf7' : 'transparent',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap'
                }}
            >
                <i className="bi bi-calendar-fill" style={{ fontSize: '1.5rem' }}></i>
                {expanded && <span className="ms-3">Calendar</span>}
            </Nav.Link>
            
            <Nav.Link 
                onClick={() => handleTabClick('archived')}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: expanded ? 'flex-start' : 'center',
                    padding: expanded ? '10px 15px' : '10px 0',
                    color: activeTab === 'archived' ? '#164780' : '#333',
                    backgroundColor: activeTab === 'archived' ? '#a3cdf7' : 'transparent',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap'
                }}
            >
                <i className="bi bi-archive-fill" style={{ fontSize: '1.5rem' }}></i>
                {expanded && <span className="ms-3">Archived Class</span>}
            </Nav.Link>
            
            <Nav.Link 
                onClick={() => handleTabClick('settings')}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: expanded ? 'flex-start' : 'center',
                    padding: expanded ? '10px 15px' : '10px 0',
                    color: activeTab === 'settings' ? '#164780' : '#333',
                    backgroundColor: activeTab === 'settings' ? '#a3cdf7' : 'transparent',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap'
                }}
            >
                <i className="bi bi-gear-fill" style={{ fontSize: '1.5rem' }}></i>
                {expanded && <span className="ms-3">Settings</span>}
            </Nav.Link>
        </Nav>
    );
}

export default Sidebar;