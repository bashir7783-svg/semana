import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("YOUR_SHEETBEST_API_URL", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    alert("✅ Application Submitted Successfully!\n📊 Data Saved to Excel Automatically");
    setFormData({ name: "", email: "", phone: "", course: "", message: "" });
  };

  const learningCards = [
    { title: "Web Development", img: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f", desc: "Full-stack professional engineering" },
    { title: "Cyber Security", img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c", desc: "Ethical hacking and digital defense" },
    { title: "UI / UX Design", img: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c", desc: "User-centric modern interfaces" },
    { title: "AI & Machine Learning", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995", desc: "Next-generation intelligent systems" },
    { title: "Data Science", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71", desc: "Analytics and predictive modeling" },
    { title: "Cloud Computing", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", desc: "AWS, Azure, and scalable systems" },
    { title: "Mobile App Development", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c", desc: "Android and iOS mastery" },
    { title: "Digital Marketing", img: "https://images.unsplash.com/photo-1557838923-2985c318be48", desc: "SEO and growth strategy" },
    { title: "Graphic Design", img: "https://images.unsplash.com/photo-1545235617-9465d2a55698", desc: "Creative branding identity" },
    { title: "DevOps Engineering", img: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7", desc: "CI/CD automation" },
    { title: "Blockchain Technology", img: "https://images.unsplash.com/photo-1639322537228-f710d846310a", desc: "Web3 & decentralized apps" },
    { title: "Game Development", img: "https://images.unsplash.com/photo-1556438064-2d7646166914", desc: "2D & 3D immersive games" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-black text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 py-6 bg-black/70 backdrop-blur-xl text-center">
        <h1 className="text-2xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
          THE PENSIVE TONE
        </h1>
        <p className="text-xs text-gray-300 tracking-widest uppercase">
          World-Class IT Learning
        </p>
      </nav>

      {/* HERO */}
      <header
        className="pt-56 pb-44 text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(0,0,0,.8), rgba(88,28,135,.8), rgba(236,72,153,.6)), url(https://images.unsplash.com/photo-1518770660439-4636190af475)"
        }}
      >
        <h2 className="text-6xl md:text-7xl font-black">
          Global Standard <br />
          <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">
            IT Education
          </span>
        </h2>
      </header>

      {/* COURSES */}
      <section className="py-28 bg-white text-gray-900">
        <h3 className="text-4xl font-extrabold text-center mb-20">
          Our Professional Programs
        </h3>

        <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto px-6">
          {learningCards.map((c, i) => (
            <div
              key={i}
              className="group relative rounded-[2rem] p-[3px] bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 hover:shadow-[0_0_50px_rgba(236,72,153,.6)] transition-all duration-500"
            >
              <div className="rounded-[1.8rem] overflow-hidden bg-white transform group-hover:-translate-y-3 transition duration-500">

                {/* IMAGE BOX */}
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-full object-cover scale-105 group-hover:scale-125 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-pink-500/30"></div>
                </div>

                {/* CONTENT */}
                <div className="p-6 text-center">
                  <h4 className="text-xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    {c.title}
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">{c.desc}</p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400">
        <h3 className="text-4xl font-extrabold text-center mb-12">Apply for Admission</h3>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-white rounded-3xl p-10 shadow-2xl text-gray-900 space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required className="p-4 rounded-xl border-2 border-purple-400 w-full" />
            <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required className="p-4 rounded-xl border-2 border-purple-400 w-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="p-4 rounded-xl border-2 border-purple-400 w-full" />
            <input name="course" placeholder="Course Interested" value={formData.course} onChange={handleChange} required className="p-4 rounded-xl border-2 border-purple-400 w-full" />
          </div>

          <textarea name="message" rows="4" placeholder="Your Message" value={formData.message} onChange={handleChange} className="w-full p-4 rounded-xl border-2 border-purple-400"></textarea>

          <button className="w-full py-4 font-bold rounded-2xl bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-300 text-white text-lg hover:scale-105 transition">
            Submit Application
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center bg-black text-gray-400 text-sm">
        © 2025 <span className="text-white font-bold">The Pensive Tone</span><br />
        Programmer <span className="text-cyan-400 font-semibold">Md. Bashir Ahamed</span>
      </footer>
    </div>
  );
}

export default App;
