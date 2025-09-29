import React from "react";
import Header from "./header";
import Courses from "./courses";
import Footer from "./footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Courses />
      </main>
      <Footer />
    </div>
  );
}

export default App;
