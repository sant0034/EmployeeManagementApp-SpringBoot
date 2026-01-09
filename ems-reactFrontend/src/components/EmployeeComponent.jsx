import React, { useState, useEffect } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeSevice';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    //  use for initialize state variable thathold the validation error messages
    const [errors, setErrors] = useState({
        firstName: "",
        lastName: "",
        email: ""
    })

    const navigator = useNavigate();
    const { id } = useParams(); // to get the id from the url for edit employee  
    // call useEffect here to fetch employee data by id and set the form fields for editing
    useEffect(() => {
        if (id) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => {
                console.log(error);
            })
        }
    }, [id]);


    // direly pass this line of code into onClick all three(firstName , lastName, email)
    // const handleFirstName = (e) => setFirstName(e.target.value);
    // const handleLastName = (e) => setLastName(e.target.value);
    // const handleEmail = (e) => setEmail(e.target.value);


    function saveOrUpdateEmployee(e) {
        e.preventDefault(); // Prevent the default form submission behavior 

        if (validateForm()) {
            const employee = { firstName, lastName, email };
            console.log(employee);

            if (id) {
                // update employee
                updateEmployee(id, employee).then((response) => {
                    console.log(response.data);
                    navigator('/employees');  // here we pass navigator
                }).catch(error => {
                    console.log(error);
                })
            } else {
                // create employee
                createEmployee(employee).then((response) => {
                    console.log(response.data);
                    navigator('/employees');  // here we pass navigator
                }).catch(error => {
                    console.log(error);
                })
            }

        }

    };

    // validation function to check the form data validation and return validation errors
    function validateForm() {
        let valid = true;

        const errorsCopy = { ...errors };

        if (firstName.trim()) {
            errorsCopy.firstName = "";
        } else {
            errorsCopy.firstName = "First name is required";
            valid = false;
        }

        if (lastName.trim()) {
            errorsCopy.lastName = "";
        } else {
            errorsCopy.lastName = "Last name is required";
            valid = false;
        }

        if (email.trim()) {
            errorsCopy.email = "";
        } else {
            errorsCopy.email = "Email is required";
            valid = false;
        }
        setErrors(errorsCopy);
        return valid;
    }


    // write functio to change page title dynamically
    function pageTitle() {
        if (id) {
            return <h2 className='text-center'>Update Employee</h2>
        } else {
            return <h2 className='text-center'>Add Employee</h2>
        }
    }


    return (
        <div className='container'>
            <br />
            <br />
            <div className='row'>
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                    {/* dynamically change the page title */}
                    {
                        pageTitle()
                    }
                    <div className='card-body'>
                        <form>
                            <div className='form-group mb-2'>
                                <label className='form-label'>First Name:</label>
                                <input
                                    type="text"
                                    placeholder='Enter Employee first Name'
                                    name='firstName'
                                    value={firstName}
                                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}  // validation error handling 
                                    onChange={(e) => setFirstName(e.target.value)} >
                                </input>
                                {/*validation error handling using javascript*/}
                                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label'>Last Name:</label>
                                <input
                                    type="text"
                                    placeholder='Enter Employee last Name'
                                    name='lastName'
                                    value={lastName}
                                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`} // validation error handling
                                    onChange={(e) => setLastName(e.target.value)} >
                                </input>
                                {/*validation error handling using javascript*/}
                                {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label'>Email:</label>
                                <input
                                    type="text"
                                    placeholder='Enter Employee Email'
                                    name='email'
                                    value={email}
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`} // validation error handling
                                    onChange={(e) => setEmail(e.target.value)} >
                                </input>
                                {/*validation error handling using javascript*/}
                                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                            </div>
                            <button className='btn btn-success' onClick={saveOrUpdateEmployee}>Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmployeeComponent