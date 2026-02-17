
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { Container } from "react-bootstrap";
import { useState } from "react";
import Home from "./components/home";
import Calendar from "./components/Calendar";
import Archived from "./components/ArchivedClass";
import Settings from "./components/Settings";
type ActiveTab = 'home' | 'calendar' | 'archived' | 'settings';


function App() {

   {/* <h1 className="text-center mt-5">Welcome to React with TypeScript</h1>
      <div className="d-flex justify-content-start mt-4">
        <MyComponent/>

      </div>

                <Counter/> */}
         
const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
    
    const handleTabChange = (tab: string) => {
        setActiveTab(tab as ActiveTab);
        
    };

   const toggleSidebar = () => {
        setSidebarExpanded(!sidebarExpanded);
    };

    const renderContent = () => {
        switch(activeTab) {
            case 'home':
                return <Home/>;
            case 'calendar':
                return <Calendar />;
            case 'archived':
                return <Archived />;
            case 'settings':
                return <Settings />;
            default:
                return <Home />;
        }
    };


 return (
        <div className="d-flex flex-column vh-100">
            
            <Header toggleSidebar={toggleSidebar} sidebarExpanded={sidebarExpanded} />
            
            <div className="d-flex flex-grow-1" style={{ marginTop: '56px' }}>
                
                <Sidebar 
                    onTabChange={handleTabChange} 
                    activeTab={activeTab} 
                    expanded={sidebarExpanded}
                />
                
               
                <Container 
                    fluid 
                    className="p-4"
                    style={{ 
                        overflowY: 'auto', 
                        backgroundColor: '#f8f9fa',
                        marginLeft: sidebarExpanded ? '250px' : '80px',
                        width: sidebarExpanded ? 'calc(100% - 250px)' : 'calc(100% - 80px)',
                        transition: 'margin-left 0.3s ease, width 0.3s ease',
                        height: 'calc(100vh - 56px)'
                    }}
                >
                    {renderContent()}
                </Container>
            </div>
        </div>
    );
}

export default App;