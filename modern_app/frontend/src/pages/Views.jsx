import { useEffect, useState } from 'react';

const genericStyle = {};

export const Admissions = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/api/admitting').then(r => r.json()).then(setData).catch(console.error);
    }, []);
    return (
        <div>
            <div className="section-title">Admitting / ER</div>
            <div className="action-bar">
                <button className="btn btn-teal">+ New Admitting</button>
            </div>
            <div className="table-wrapper">
                <table>
                    <thead><tr><th>Admit ID</th><th>Case No.</th><th>Patient Name</th><th>Admit Date</th><th>Status</th></tr></thead>
                    <tbody>
                        {data.map(d => (
                            <tr key={d.ADMITTINGID}>
                                <td>{d.ADMITTINGID}</td>
                                <td>{d.CASENUM}</td>
                                <td><b>{d.FNAME} {d.LNAME}</b></td>
                                <td>{new Date(d.DATEADMIT).toLocaleString()}</td>
                                <td><span className="badge badge-admitted">Active</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const Rooms = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/api/rooms').then(r => r.json()).then(setData).catch(console.error);
    }, []);
    return (
        <div>
            <div className="section-title">Room & Bed Management</div>
            <div className="table-wrapper">
                <table>
                    <thead><tr><th>Room ID</th><th>Room Name</th><th>Type</th><th>Station</th><th>Doctor Assigned</th><th>Beds</th><th>Price/Day</th></tr></thead>
                    <tbody>
                        {data.map(d => (
                            <tr key={d.ROOMID}>
                                <td>{d.ROOMID}</td>
                                <td><b>{d.RNAME}</b></td>
                                <td>{d.ROOMTYPE}</td>
                                <td>Station {d.STATION}</td>
                                <td>{d.DOCTOR || '-'}</td>
                                <td>{d.RBEDNUM} beds</td>
                                <td>₱{d.RPRICE}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const Physicians = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/api/doctors').then(r => r.json()).then(setData).catch(console.error);
    }, []);
    return (
        <div>
            <div className="section-title">Physician Roster</div>
            <div className="action-bar">
                <button className="btn btn-teal">+ Add Physician</button>
            </div>
            <div className="table-wrapper">
                <table>
                    <thead><tr><th>Doc ID</th><th>Full Name</th><th>Specialization</th><th>Contact No.</th></tr></thead>
                    <tbody>
                        {data.map(d => (
                            <tr key={d.DOCID}>
                                <td>{d.DOCID}</td>
                                <td><b>{d.DOCNAME}</b></td>
                                <td>{d.DOCFIELDS}</td>
                                <td>{d.CONTACTNUM || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const Newborns = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/api/newborn').then(r => r.json()).then(setData).catch(console.error);
    }, []);
    return (
        <div>
            <div className="section-title">Newborn / Nursery Delivery Records</div>
            <div className="table-wrapper">
                <table>
                    <thead><tr><th>ID</th><th>Child Name</th><th>Sex</th><th>Date of Birth</th><th>Time</th><th>Type</th><th>Birth Weight</th></tr></thead>
                    <tbody>
                        {data.map(d => (
                            <tr key={d.NEWBORNID}>
                                <td>{d.NEWBORNID}</td>
                                <td><b>{d.CNAME}</b></td>
                                <td>{d.CSEX}</td>
                                <td>{new Date(d.DBIRTH).toLocaleDateString()}</td>
                                <td>{d.TIMEBIRTH}</td>
                                <td>{d.TYPOFBIRTH}</td>
                                <td>{d.WEIGHTBIRTH}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const Billing = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/api/billing').then(r => r.json()).then(setData).catch(console.error);
    }, []);
    return (
        <div>
            <div className="section-title">Billing Ledger</div>
            <div className="table-wrapper">
                <table>
                    <thead><tr><th>Bill ID</th><th>Case No.</th><th>No. of Days</th><th>Medicine</th><th>Lab</th><th>Prof. Fee</th><th>Total</th></tr></thead>
                    <tbody>
                        {data.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center' }}>No billing records found.</td></tr>}
                        {data.map(d => (
                            <tr key={d.BILLINGID}>
                                <td>{d.BILLINGID}</td>
                                <td>{d.CASENUM}</td>
                                <td>{d.NUMDAYS}</td>
                                <td>₱{d.MEDICINERF}</td>
                                <td>₱{d.LAB}</td>
                                <td>₱{d.PROFESSIONALFEE}</td>
                                <td><b>₱{d.TOTAL}</b></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const Diagnosis = () => {
    return (
        <div>
            <div className="section-title">Diagnosis</div>
            <p style={{ color: '#555', fontSize: '12px' }}>Manage diagnosis codes and descriptions from this module.</p>
        </div>
    );
};

export const ManageUsers = () => {
    return (
        <div>
            <div className="section-title">Manage Users</div>
            <p style={{ color: '#555', fontSize: '12px' }}>Add, edit, and remove system user accounts and roles.</p>
        </div>
    );
};

export const Report = () => {
    return (
        <div>
            <div className="section-title">Reports</div>
            <p style={{ color: '#555', fontSize: '12px' }}>Generate hospital statistical and inventory reports.</p>
        </div>
    );
};
