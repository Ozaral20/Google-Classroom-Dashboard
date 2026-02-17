import { Container } from 'react-bootstrap';

function Settings() {
    return (
        <Container className="mt-4">
            <h1>Settings</h1>
            <p>Your settings will appear here.</p>
            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Preferences</h5>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="darkMode" />
                        <label className="form-check-label" htmlFor="darkMode">
                            Dark Mode
                        </label>
                    </div>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="notifications" />
                        <label className="form-check-label" htmlFor="notifications">
                            Enable Notifications
                        </label>
                    </div>
                </div>
            </div>
        </Container>
    );
}

export default Settings;