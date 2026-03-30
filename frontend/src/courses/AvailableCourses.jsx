import React, {useEffect} from 'react'

const AvailableCourses = () => {

    const token = localStorage.getItem('token');
        useEffect(async() => {
            const res = await fetch('http://127.0.0.1:8000/api/student/courses/available', {
                method: 'GET',
                headers: {
                    'Authorization' : `Bearer ${token}`,
                    'Content-Type' : 'Content-Type'
                }
            });

            const data = res.json();
            console.log(data);
        }, [])
return (
    <></>    
  )
}

export default AvailableCourses 