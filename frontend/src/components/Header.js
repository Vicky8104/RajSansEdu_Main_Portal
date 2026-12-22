import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Header.css";

const members = [
  {
    img: "https://i.pravatar.cc/300?img=1",
    name: "प्रियंका जोधावत",
    post: "आयुक्त",
  },
  {
    img: "https://i.pravatar.cc/300?img=2",
    name: "डाॅ. भास्कर शर्मा",
    post: "संयुक्त निदेशक",
  },
  {
    img: "https://i.pravatar.cc/300?img=4",
    name: "डाॅ. महेन्द्र कुमार शर्मा",
    post: "उपनिदेशक",
  },
];

function Header() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % members.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          <img
            src="/logo.png"
            alt="Department logo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
        <div className="center">
          <div className="center-top">
            <h1 className="depName">संस्कृत-शिक्षा-विभाग-राजस्थानम्</h1>
          </div>
          <div className="center-bottom">
            <h2>पदस्थापन-परामर्श-पोर्टलम्</h2>
          </div>
        </div>
        <div className="left">
          {/* <img src={members[index].img} alt="Person" /> */}
          <div className="info">
            <h4>{members[index].name}</h4>
            <p>{members[index].post}</p>
          </div>
        </div>
      </div>
      <div className="navbar-container">
        <div className="nav-with-icon">
          <Navbar />
        </div>
        <div className="marquee">
          <div className="marquee-container">
            <div className="marquee-text">
                
              📢 अध्यापक लेवल प्रथम/द्वितीय (विभिन्न विषय) अधिशेष कार्मिक
              पदस्थापन काउंसलिग आवेदन की अन्तिम तिथि 13.12.2026 सांय 06:00 बजे
              है..........|
              
                                       📢 अध्यापक लेवल प्रथम/द्वितीय (विभिन्न विषय) अधिशेष कार्मिक
              पदस्थापन काउंसलिग आवेदन की अन्तिम तिथि 13.12.2026 सांय 06:00 बजे
              है.
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
