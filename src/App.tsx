import { useState } from "react";
import "./App.css";
import CollegeCard from "./components/CollegeCard";

const colleges = [
  {
    name: "IIT Delhi",
    location: "Delhi, India",
    courses: "B.Tech • M.Tech • MBA",
    rating: 4.8,
    description:
      "One of India's top engineering institutes with excellent placements.",
  },

  {
    name: "NIT Trichy",
    location: "Tamil Nadu, India",
    courses: "Engineering • MCA • MBA",
    rating: 4.7,
    description:
      "Highly reputed NIT known for academics and campus life.",
  },

  {
    name: "BITS Pilani",
    location: "Rajasthan, India",
    courses: "B.Tech • MBA",
    rating: 4.6,
    description:
      "Top private engineering institution with innovation-driven culture.",
  },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCollege, setSelectedCollege] = useState<any>(null);

  return (
    <div className="app">

      {/* Header */}

      <header className="header">
        <h2>CollegeFinder</h2>

        <button className="login-btn">
          Login
        </button>
      </header>

      {/* Hero */}

      <section className="hero">
        <h1>Discover Your Perfect College</h1>

        <p>
          Search, compare and explore colleges across India.
        </p>

        <input
          className="search-input"
          type="text"
          placeholder="Search colleges..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </section>

      {/* Cards */}

      <div className="cards-container">

        {colleges
          .filter((college) =>
            college.name
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
          )
          .map((college, index) => (
            <CollegeCard
              key={index}
              name={college.name}
              location={college.location}
              courses={college.courses}
              rating={college.rating}
              onViewDetails={() =>
                setSelectedCollege(college)
              }
            />
          ))}
      </div>

      {/* Modal */}

      {selectedCollege && (
        <div className="modal-overlay">
          <div className="modal">

            <h2>{selectedCollege.name}</h2>

            <p>{selectedCollege.location}</p>

            <p>{selectedCollege.courses}</p>

            <p>{selectedCollege.description}</p>

            <h4>⭐ {selectedCollege.rating}</h4>

            <button
              onClick={() => setSelectedCollege(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Footer */}

      <footer className="footer">
        <p>
          Built with React + TypeScript
        </p>
      </footer>

    </div>
  );
}