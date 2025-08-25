import { useState } from "react";



const Form = () => {


    const [student, setStudent] = useState({ hobbies: [] })



    function InputValue(e) {
        //method -1

        const name = e.target.name
        const value = e.target.value

        const newStudent = {
            [name]: value
        }




        if (e.target.type === "checkbox") {

            let updatedHobbies = [...student.hobbies];
            
            if (e.target.checked) {
                updatedHobbies.push(value);
            } else {
                updatedHobbies = updatedHobbies.filter(hobby => hobby !== value);
            }
            setStudent({ ...student, hobbies: updatedHobbies });
        }
        else {
            setStudent({ ...student, ...newStudent })
        }




    }




    function FormOutput(e) {

        e.preventDefault();
        alert("Student Added.....")
        console.log(student);

    }




    return (
        <>


            <div class="container  mt-5">
                <div class="row w-100">


                    <div class="col-md-6">
                        <div class="form-container p-4 shadow rounded bg-light">
                            <h4 class="text-center mb-4">Student Portal</h4>
                            <form id="studentForm" onSubmit={FormOutput}>
                                <div class="mb-3">
                                    <input type="text" name="name" onChange={(e) => InputValue(e)} class="form-control" id="name" placeholder="Enter your name" />
                                </div>
                                <div class="mb-3">
                                    <input type="email" name="email" onChange={(e) => InputValue(e)} class="form-control" id="email" placeholder="Enter your email" />
                                </div>
                                <div class="mb-3">
                                    <input type="number" name="tel" onChange={(e) => InputValue(e)} class="form-control" id="mobile" placeholder="Enter mobile number" />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Enter BirthDate</label>
                                    <input type="date" name="date" onChange={(e) => InputValue(e)} class="form-control" id="birth" />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Select City</label>
                                    <select class="form-select" id="city" name="city" onChange={(e) => InputValue(e)}>
                                        <option value="">--Select City--</option>
                                        <option value="Ahmedabad">Ahmedabad</option>
                                        <option value="Surat">Surat</option>
                                        <option value="Gandhinagar">Gandhinagar</option>
                                        <option value="Rajkot">Rajkot</option>
                                    </select>
                                </div>
                                <div class="mb-3">

                                    <label class="form-label d-block">Gender</label>

                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="radio" name="gender" onChange={(e) => InputValue(e)} value="Male" id="male" />
                                        <label class="form-check-label" htmlFor="male">Male</label>
                                    </div>

                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="radio" name="gender" onChange={(e) => InputValue(e)} value="Female" id="female" />
                                        <label class="form-check-label" htmlFor="female">Female</label>
                                    </div>
                                    <div class="form-check form-check-inline">
                                        <input class="form-check-input" type="radio" name="gender" onChange={(e) => InputValue(e)} value="Other" id="other" />
                                        <label class="form-check-label" htmlFor="other">Other</label>
                                    </div>
                                </div>


                                <div class="mb-3">
                                    <label class="form-label d-block">Hobbies</label>
                                    <div class="d-flex flex-wrap">
                                        <div class="form-check me-3">
                                            <input class="form-check-input" type="checkbox" value="Play" id="play" name="hobbies"  onChange={(e) => InputValue(e)} />
                                            <label class="form-check-label" htmlFor="play">Play</label>
                                        </div>
                                        <div class="form-check me-3">
                                            <input class="form-check-input" type="checkbox" value="Reading" id="reading" name="hobbies"  onChange={(e) => InputValue(e)}  />
                                            <label class="form-check-label" htmlFor="reading">Reading</label>
                                        </div>
                                        <div class="form-check me-3">
                                            <input class="form-check-input" type="checkbox" value="Singing" id="singing" name="hobbies"  onChange={(e) => InputValue(e)}  />
                                            <label class="form-check-label" htmlFor="singing">Singing</label>
                                        </div>
                                        <div class="form-check me-3">
                                            <input class="form-check-input" type="checkbox" value="Dancing" id="dancing" name="hobbies"  onChange={(e) => InputValue(e)}  />
                                            <label class="form-check-label" htmlFor="dancing">Dancing</label>
                                        </div>
                                    </div>
                                </div>


                                <div class="mb-3">
                                    <label class="form-label">Address</label>
                                    <textarea class="form-control" rows="3" id="address" name="address" onChange={(e) => InputValue(e)} placeholder="Enter your address"></textarea>
                                </div>


                                <button type="submit" class="btn btn-primary w-100">Submit</button>
                            </form>
                        </div>
                    </div>


                    <div class="col-md-6">
                        <div class="output-container p-4 shadow rounded bg-light">
                            <h4 class="mb-4">Student Details</h4>
                            <p><strong>Student Name:</strong> <span id="outName">{student?.name}</span></p>
                            <p><strong>Email:</strong> <span id="outEmail">{student?.email}</span></p>
                            <p><strong>Mobile:</strong> <span id="outMobile">{student?.tel}</span></p>
                            <p><strong>BirthDate:</strong> <span id="outBirth">{student?.date}</span></p>
                            <p><strong>City:</strong> <span id="outCity">{student?.city}</span></p>
                            <p><strong>Gender:</strong> <span id="outGender">{student?.gender}</span></p>
                            <p><strong>Hobbies:</strong> <span id="outHobbies">{student?.hobbies.join(", ")}</span></p>
                            <p><strong>Address:</strong> <span id="outAddress">{student?.address}</span></p>
                        </div>
                    </div>

                </div>
            </div>






        </>
    )




}

export default Form;