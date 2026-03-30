import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name : "",
    email : "",
    role : "",
    password : "",
    interests : []
  });

  const interestsList  = [
    {id : 1, name : "Programming" },
    {id : 2, name : "Web Development" },
    {id : 3, name : "Mobile Development"},
    {id : 4, name : "Artificial Intelligence" },
    {id : 5, name : "Cyber Security"},
    {id : 6, name : "Data Science"}
  ]

  const handleChange  = (e) => {
    setForm({...form, [e.target.name] : e.target.value})
  } 

  const handleInterestChange = (id) => {
    if (form.interests.includes(id)) {
      setForm({
        ...form,
        interests: form.interests.filter((i) => i !== id),
      });
    } else {
      setForm({
        ...form,
        interests: [...form.interests, id],
      });
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const res = await fetch('http://127.0.0.1:8000/api/register', {
        method: 'POST',
        headers: { 
            'content-type': 'application/json',
            'accept' : 'application/json'
        },
        body: JSON.stringify({
            name : form.name,
            email: form.email,
            role: form.role,
            password: form.password,
            interests: form.interests,
        })  
    });

    const data = await data.json();
    if(data.ok){
      localStorage.setItem("token", data.access.token);
      window.location.href("/dashboard")
    }else{
      console.log("response is : ", data);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Register
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        {/* Role */}
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full mb-4 p-3 border rounded-lg"
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        {/* Interests (only for students) */}
        {form.role === "student" && (
          <div className="mb-4">
            <p className="mb-2 font-medium">Select Interests:</p>
            <div className="grid grid-cols-2 gap-2">
              {interestsList.map((interest) => (
                <label
                  key={interest.id}
                  className="flex items-center gap-2"
                >
                  <input
                    type="checkbox"
                    checked={form.interests.includes(interest.id)}
                    onChange={() =>
                      handleInterestChange(interest.id)
                    }
                  />
                  {interest.name}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}
