import React, { useState } from 'react'
import useCourseStore from '../app/createStore'

const CourseForm = () => {
    const addCourse = useCourseStore((state)=>state.addCourse)
    const [courseTitle, setCourseTitle] = useState("")
    console.log("CourseForm Rendered");

    const handleCourseSubmit = () => {
        if (!courseTitle) return alert("Please add a course title")

    
        addCourse({
            id: Math.ceil(Math.random() * 1000000),
            title: courseTitle
        })
        setCourseTitle("")
    }
    

  return (
    <div className="form container">
        <input 
        value={courseTitle}
        onChange={(e)=>{
            setCourseTitle(e.target.value)
        }}
        className="form input mb-2" />

        <button 
        onClick={()=>{
            handleCourseSubmit();
        }}
        className="form-submit-btn mb-2">
            AddCourse
        </button>
    </div>
  )
}

export default CourseForm