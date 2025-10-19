import { useContext, useEffect } from "react";
import { CreateStudentContext } from "../Contexts/CreateStudentContext";

function Home() {

    const branches = [
    "B.Tech CS",
    "B.Tech AI",
    "B.Tech IT",
    "B.Tech IoT",
    "B.Tech Mechanical",
    "BCA",
    "BBA",
    "MBA",
    "MCA"
  ];

  const years = ["1st", "2nd", "3rd", "4th"];

  const duration = ["2 years","3 years","4 years"];

  const gender = ["Male","Female","Other"];

  const admissionyear = [ 2020 , 2021 , 2022 , 2023 , 2024 , 2025 ];

  const context = useContext(CreateStudentContext);

  const {currentYear , setCurrentYear , studentByYear,studentDetails ,allStudentDetails , Branch , setBranch,studentByBranch , Duration , setDuration , Gender , setGender , admissionYear , setAdmissionYear,studentByGender , studentByDuration , studentByAdmissionYear , studentByFilter} = context; 

  useEffect(()=>{
    //Count the number of filters
    const filter = [currentYear , Branch , Duration , Gender , admissionYear].filter(Boolean).length;

    console.log("Filter length ->",filter)
    if(filter === 0){
      allStudentDetails();
    }
    else if(filter === 1){
        if(currentYear) studentByYear();
        else if(Branch) studentByBranch();
        else if(Gender) studentByGender();
        else if(Duration) studentByDuration();
        else if(admissionYear) studentByAdmissionYear();
    }
    else{
      studentByFilter();
    }
    
    

  },[currentYear,Branch,Duration , Gender , admissionYear]);

  const handleCurrentYear = (e)=> setCurrentYear( e.target.value);

  const handleBranch = (e) =>setBranch(e.target.value);

  const handleDuration = (e) => setDuration(e.target.value);

  const handleGender = (e) => setGender(e.target.value);

  const handleAdmissionYear = (e) => setAdmissionYear(e.target.value);
  return (
    <>
      <div className="p-5">
        <div className="md:text-4xl text-2xl font-bold text-center mb-5">Student Details</div>

        <div className="grid grid-cols-3 md:grid-cols-5 mb-6 justify-center md:mx-25">
  {/* Branch */}
  <div className="flex flex-col items-center ">
    <p className="font-medium text-gray-700 mb-1 text-center">Select Branch</p>
    <select
       className="border rounded-lg p-1 text-[14px] sm:text-[10px] md:p-2 md:text-base text-center "
      onChange={handleBranch}
      value={Branch}
    >
      <option value="" className="sm:text-[10px]">-- Branch --</option>
      {branches.map((b, i) => (
        <option key={i} value={b}>{b}</option>
      ))}
    </select>
  </div>

  {/* Current Year */}
  <div className="flex flex-col items-center ">
    <p className="font-medium text-gray-700 mb-1 text-center">Select Year</p>
    <select
       className="border rounded-lg p-1 text-[14px] sm:text-[10px] md:p-2 md:text-base text-center"
      onChange={handleCurrentYear}
      value={currentYear}
    >
      <option value="">-- Year --</option>
      {years.map((y, i) => (
        <option key={i} value={y}>{y}</option>
      ))}
    </select>
  </div>

  {/* Duration */}
  <div className="flex flex-col items-center">
    <p className="font-medium text-gray-700 mb-1 text-center">Select Duration</p>
    <select
       className="border rounded-lg p-1 text-[14px] sm:text-[10px] md:p-2 md:text-base text-center "
      onChange={handleDuration}
      value={Duration}
    >
      <option value="">-- Duration --</option>
      {duration.map((d, i) => (
        <option key={i} value={d}>{d}</option>
      ))}
    </select>
  </div>

  {/* Gender */}
  <div className="flex flex-col items-center">
    <p className="font-medium text-gray-700 mb-1 text-center">Select Gender</p>
    <select
       className="border rounded-lg p-1 text-[14px] text-center  sm:text-[10px] md:p-2 md:text-base"
      onChange={handleGender}
      value={Gender}
    >
      <option value="">-- Gender --</option>
      {gender.map((g, i) => (
        <option key={i} value={g}>{g}</option>
      ))}
    </select>
  </div>

  {/* Admission Year */}
  <div className="flex flex-col items-center">
    <p className="font-medium md:text-lg text-sm text-gray-700 mb-1 text-center ">Select Admission Year</p>
    <select
       className="border rounded-lg p-1 text-[14px] text-center sm:text-[10px] md:p-2 md:text-base"
      onChange={handleAdmissionYear}
      value={admissionYear}
    >
      <option value="">-- Admission Year --</option>
      {admissionyear.map((a, i) => (
        <option key={i} value={a}>{a}</option>
      ))}
    </select>
  </div>
</div>


  <div className="flex justify-center">
  <table className="border text-center text-[10px] md:text-lg">
    <thead className="bg-gray-200">
      <tr>
        <th className="p-2 border">Name</th>
        <th className="p-2 border">Roll Number</th>
        <th className="p-2 border">Gender</th>
        <th className="p-2 border">Branch</th>
        <th className="p-2 border">Current Year</th>
        <th className="p-2 border">Duration</th>
        <th className="p-2 border">Admission Year</th>
      </tr>
    </thead>
    <tbody>
      {studentDetails && studentDetails.map((data, i) => (
        <tr key={i} className="odd:bg-white even:bg-gray-50">
          <td className="border p-2">{data.name}</td>
          <td className="border p-2">{data.rollnumber}</td>
          <td className="border p-2">{data.gender}</td>
          <td className="border p-2">{data.branch}</td>
          <td className="border p-2">{data.currentYear}</td>
          <td className="border p-2">{data.duration}</td>
          <td className="border p-2">{data.admissionYear}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      </div>
    </>
  );
}

export default Home;
