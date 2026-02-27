import React, {useState, useEffect} from "react";
import { useNavigate } from 'react-router-dom';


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
                    <tr>
                        <td>26-02-2025</td>
                        <td>img</td>
                        <td>Zone 1</td>
                        <td>Helmet</td>
                        <td>66%</td>
                        <td>High</td>
                        <td>Pending Review</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
}

export default Dashboard;