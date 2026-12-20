import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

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
         
      <main className="content">
        <h2>Welcome to RajSansEdu Counseling Portal</h2>
        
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
      <footer1>
        <Footer />
        {/* <p>RajSansEdu Counseling Portal</p>
        <p>Rajasthan Sanskrit Education Department</p>
        <p>@ RajSansEdu Main Counseling Portal</p> */}
      </footer1>
    </div>
  );
}

export default App;
