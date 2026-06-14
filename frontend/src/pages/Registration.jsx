import { useState } from "react";
import axios from "axios";

function Registration() {

    const [formData, setFormData] = useState({
        companyName: "",
        address1: "",
        address2: "",
        city: "",
        state: "",
        pin: "",
        companyType: "",
        authorisedPerson: "",
        designation: "",
        cellNo: "",
        companySTNo: "",
        vatRegNo: "",
        email:""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.companyName.trim() === "") {
            alert("Company Name is required");
            return;
        }

        if (formData.address1.trim() === "") {
            alert("Address Line 1 is required");
            return;
        }

        if (formData.city.trim() === "") {
            alert("City is required");
            return;
        }

        if (formData.state.trim() === "") {
            alert("State is required");
            return;
        }

        if (!/^[0-9]{6}$/.test(formData.pin)) {
            alert("PIN must be 6 digits");
            return;
        }

        if (formData.companyType === "") {
            alert("Select Holding Type");
            return;
        }

        if (formData.authorisedPerson.trim() === "") {
            alert("Authorised Person is required");
            return;
        }

        if (formData.designation.trim() === "") {
            alert("Designation is required");
            return;
        }

        if (!/^[0-9]{10}$/.test(formData.cellNo)) {
            alert("Cell Number must be 10 digits");
            return;
        }

        if (formData.companySTNo.trim() === "") {
            alert("Company ST No is required");
            return;
        }

        if (formData.vatRegNo.trim() === "") {
            alert("VAT Reg No is required");
            return;
        }

         if (formData.email.trim() === "") {
            alert("Email is required");
            return;
        }

       try {
    const response = await axios.post(
        "http://localhost:8080/api/register",
        formData
    );

    alert(response.data);
} catch (error) {
    console.error(error);
    alert("Request Failed");
}
    };
    const handleClear = () => {
        setFormData({
            companyName: "",
            address1: "",
            address2: "",
            city: "",
            state: "",
            pin: "",
            companyType: "",
            authorisedPerson: "",
            designation: "",
            cellNo: "",
            companySTNo: "",
            vatRegNo: "",
            email:""
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Company Name:</label>
                <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label>City</label>
                <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Address Line 1</label>
                <input
                    type="text"
                    name="address1"
                    value={formData.address1}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>State</label>
                <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Address Line 2</label>
                <input
                    type="text"
                    name="address2"
                    value={formData.address2}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>PIN</label>
                <input
                    type="text"
                    name="pin"
                    value={formData.pin}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Holding Type</label>
                <input
                    type="radio"
                    name="companyType"
                    value="Proprietary"
                    onChange={handleChange}
                /> Proprietary

                <input
                    type="radio"
                    name="companyType"
                    value="Pvt Ltd"
                    onChange={handleChange}
                /> Pvt Ltd

                <input
                    type="radio"
                    name="companyType"
                    value="Ltd"
                    onChange={handleChange}
                /> Ltd
            </div>

            <div>
                <label>Authorised Person</label>
                <input
                    type="text"
                    name="authorisedPerson"
                    value={formData.authorisedPerson}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Designation</label>
                <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Cell Number</label>

                <input
                    type="text"
                    name="cellNo"
                    value={formData.cellNo}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Company ST No</label>

                <input
                    type="text"
                    name="companySTNo"
                    value={formData.companySTNo}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>VAT Reg No</label>

                <input
                    type="text"
                    name="vatRegNo"
                    value={formData.vatRegNo}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Email</label>
                <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>

            <button type="submit">Submit</button>
            <button type="button" onClick={handleClear}>
                Clear
            </button>
        </form>
    );
}

export default Registration;
