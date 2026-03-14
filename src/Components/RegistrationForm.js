import { useState } from 'react';
import '../Stylesheet/RegistrationForm.css';

const RegistrationForm = () => {

    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [phone, setPhone] = useState();
    const [date, setDate] = useState();
    const [address, setAddress] = useState();
    const [slot, setSlot] = useState();


    const today = new Date().toISOString().split("T")[0];

    const generateSlots = () => {
        const slots = [];
        let start = new Date();
        start.setHours(9, 0, 0); // 9:00 AM

        let end = new Date();
        end.setHours(21, 0, 0); // 9:00 PM

        while (start < end) {
            let next = new Date(start.getTime() + 30 * 60000);

            const format = (time) =>
                time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            slots.push(`${format(start)} - ${format(next)}`);

            start = next;
        }

        return slots;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            name,
            email,
            phone,
            date,
            address,
            slot,
        };

        const response = await fetch("http://127.0.0.1:8000/api/book-slot", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        alert(result.message);

        if (result.data) {

            const message =
                `      *New Slot Booking*

                Name: ${result.data.name}
                Email: ${result.data.email}
                Phone: ${result.data.phone}
                Date: ${result.data.date}
                Address: ${result.data.address}
                Slot Time: ${result.data.slot}`;

            const ownerNumber = "8610766168"; // owner whatsapp number

            const whatsappURL =
                `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank");

        }

       

        setName('');
        setEmail('');
        setAddress('');
        setDate('');
        setPhone('');
        setSlot('');

    };

    return (

        <div className="form-container">
            <div className="form-card">
                <h2 className="form-title">Slot Registration</h2>

                <form className="registration-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Mobile</label>
                        <input type="text" name="mobile" value={phone} onChange={(e) => setPhone(e.target.value)} pattern="\d{10}" required />
                    </div>

                    <div className="form-group">
                        <label>Date</label>
                        <input type="date"
                            name="date"
                            value={date}
                            min={today}
                            onChange={(e) => setDate(e.target.value)}
                            required />
                    </div>

                    <div className="form-group">
                        <label>Time Slot</label>
                        <select name="slot" value={slot} onChange={(e) => setSlot(e.target.value)} required>
                            <option value="">Select a time slot</option>

                            {generateSlots().map((s, index) => (
                                <option key={index} value={s}>{s}</option>
                            ))}

                        </select>
                    </div>

                    <div className="form-group full-width">
                        <label>Address</label>
                        <textarea name="address" rows="3" value={address} onChange={(e) => setAddress(e.target.value)} required></textarea>
                    </div>

                    <div className="form-actions full-width">
                        <button type="submit" className="submit-btn"> Register Slot </button>
                    </div>
                </form>
            </div>
        </div>

    );

};

export default RegistrationForm;

