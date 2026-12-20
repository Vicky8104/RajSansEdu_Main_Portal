import "./App.css";
import Header from "./components/Header";

function App() {
  const openNewAppointment = () => {
    window.location.href = "https://demo-project-livid-chi.vercel.app/";
  };
  const openSurplus = () => {
    window.location.href = "https://test-project-peach-kappa.vercel.app/";
  };

  return (
    <div className="main-container">

        <Header />
        {/* <div className="logo-box">
          <img
            src="/logo.png"
            alt="Department logo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
        <div className="header-text">
          <h1>Rajasthan Sanskrit Education Department</h1>
          <p>RajSansEdu Counseling Portal</p>
        </div> */}
      
      <main className="content">
        <h2>Select Your Counseling</h2>
        <p className="subtitle">कृपया अपनी Counseling का चयन करें।</p>
        <div className="portal-container">
          <div className="portal-card new">
            <div className="portal-icon">🧑‍💼</div>
            <h3>New Appointment</h3>
            <p>नवीन नियुक्ति हेतु Counseling</p>
            <button onClick={openNewAppointment}>Select Portal</button>
          </div>
          <div className="portal-card surplus">
            <div className="portal-icon">🧑‍💼🧑‍💼</div>
            <h3>Surplus Employees</h3>
            <p>अधिशेष कार्मिकों हेतु Counseling</p>
            <button onClick={openSurplus}>Select Portal</button>
          </div>
        </div>
      </main>
      <footer>
        <p>RajSansEdu Counseling Portal</p>
        <p>Rajasthan Sanskrit Education Department</p>
        <p>@ RajSansEdu Main Counseling Portal</p>
      </footer>
    </div>
  );
}

export default App;
