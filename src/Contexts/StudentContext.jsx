import { useState } from "react";
import { CreateStudentContext } from "./CreateStudentContext";
import axios from "axios";

function StudentContext(props){

    const backendURL = import.meta.env.VITE_BACKEND_URL;

    const [ currentYear , setCurrentYear] = useState("");

    const [studentDetails , setStudentDetails] = useState([]);

    const [ Branch , setBranch ] = useState("");

    const [ Duration , setDuration ] = useState("");

    const [ Gender , setGender] = useState("");

    const [admissionYear , setAdmissionYear ] = useState("");

    async function studentByYear() {
        try {
            const response = await axios.get(`${backendURL}/studentdetails/currentyear/${currentYear}`);
            console.log(response.data.data);
            setStudentDetails(response.data.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    async function allStudentDetails(){
        try {
            const response = await axios.get(`${backendURL}/studentdetails/`);
            console.log(response.data)
            console.log(response.data.studentDetails);
            setStudentDetails(response.data.studentDetails);
        } catch (error) {
            console.error(error.message);
        }

    }

    
    async function studentByBranch() {
        try {
            const response = await axios.get(`${backendURL}/studentdetails/branch/${Branch}`);
            console.log(response.data.data);
            setStudentDetails(response.data.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    async function studentByDuration() {
        try {
            const response = await axios.get(`${backendURL}/studentdetails/duration/${Duration}`);
            console.log(response.data.data);
            setStudentDetails(response.data.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    async function studentByGender() {
        try {
            const response = await axios.get(`${backendURL}/studentdetails/gender/${Gender}`);
            console.log(response.data.data);
            setStudentDetails(response.data.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    async function studentByAdmissionYear() {
        try {
            const response = await axios.get(`${backendURL}/studentdetails/admissionyear/${admissionYear}`);
            console.log(response.data.data);
            setStudentDetails(response.data.data);
        } catch (error) {
            console.error(error.message);
        }
    }

     async function studentByFilter() {
        try {
            const response = await axios.get(`${backendURL}/studentdetails/filter`,{
                params:{
                    gender:Gender || undefined,
                    currentYear : currentYear || undefined,
                    branch :Branch || undefined,
                    duration :Duration || undefined,
                    admissionYear : admissionYear || undefined
                }
            });
            console.log(response.data.filteredData);
            setStudentDetails(response.data.filteredData);
        } catch (error) {
            console.error(error.message);
        }
    }


    return(
        <>
            <CreateStudentContext.Provider value={{currentYear , setCurrentYear ,studentByYear,studentDetails,allStudentDetails,Branch , setBranch,studentByBranch,Duration , setDuration , Gender , setGender , admissionYear , setAdmissionYear,studentByDuration,studentByGender,studentByAdmissionYear,studentByFilter}}>
                {props.children}
             </CreateStudentContext.Provider>
        </>
    )
}

export default StudentContext;