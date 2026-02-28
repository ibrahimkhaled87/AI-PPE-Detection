import React, {useState, useEffect} from "react";
import { useNavigate } from 'react-router-dom';

const uploads_path = "http://localhost:5000/uploads/";


function Dashboard() {
    const navigate = useNavigate();

    //If no token, navigate to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
        // Token does not exist, redirect to login
        navigate("/");
        }
    }, [navigate]);

    //Fetch incident_log from Backend
    const [backendData, setBackendData] = useState(); 
    useEffect(() => {
        fetch("/incident_log").then(response => response.json()).then(data => {
            setBackendData(data)
        });
    })


    const logout = async (e) => {
        localStorage.removeItem("token");
        navigate("/");
    }
    
    return <div className="Dashboard">
        <div className="left-nav">
            <h2>AI-Powered PPE<br /> Safety Detection</h2>
            <ul>
                <li>Dashboard</li>
                <li>Incident Log</li>
                <li>Settings</li>
            </ul>
            <div className="logged-user">
                <img src="images/user.svg" alt=""/>
                <div className="info">
                    <p>Ibrahim Khaled</p>
                    <p>HSE Officer</p>
                </div>
            </div>
        </div>
        <div className="right">
            <div className="top-row">
                <h3>Incident Log</h3>
                <div className="logout" onClick={logout}>
                    <img src="images/logout.svg" alt="" />
                    <p>Logout</p>
                </div>
            </div>
            <input type="text" placeholder="Search Incident..."/>
            <input type="date" placeholder="Date Range"/>
            <select>
                <option value="High" defaultChecked>High</option>
            </select>

            <table>
                <thead>
                    <tr>
                        <th>Datestamp</th>
                        <th>Preview</th>
                        <th>Zone</th>
                        <th>Violation</th>
                        <th>Confidence</th>
                        <th>Severity</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Map from db */}
                    <tr>
                        <td>26-02-2025</td>
                        <td>img</td>
                        <td>Zone 1</td>
                        <td>Helmet</td>
                        <td>66%</td>
                        <td>High</td>
                        <td>Pending Review</td>
                    </tr>
                    {typeof(backendData) === 'undefined' ? <p>loading...</p> : backendData.map((index) =>
                        <tr>
                            <td>{index.datestamp}</td>
                            <td><img src={uploads_path+index.preview+'.jpg'} alt="" /></td>
                            <td>{index.zone}</td>
                            <td>{index.violation}</td>
                            <td>{index.confidence}</td>
                            <td>{index.severity}</td>
                            <td>{index.status}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
}

export default Dashboard;