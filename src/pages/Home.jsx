import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import Drawer from "../components/Drawer";
import { Search } from "lucide-react";

const Home = () => {
  // 🔥 Drawer State
  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <div>
      {/* HEADER */}
      <Header />

      {/* MAIN LAYOUT */}
      <div className="mainLayout">
        <Sidebar />

        <div className="contentArea">
          {/* TOP BAR */}
          <div className="topBar">
            <h1>Knowledge Base</h1>

            <div className="topRight">
              {/* SEARCH */}
              <div className="searchWrapper">
                <Search size={16} className="searchIcon" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="searchInput"
                />
              </div>

              {/* CREATE BUTTON */}
              <button className="createBtn" onClick={() => setOpenDrawer(true)}>
                + Create New
              </button>
            </div>
          </div>

          {/* CARDS GRID */}
          <div className="gridContainer">
            {Array(6)
              .fill()
              .map((_, i) => (
                <Card key={i} />
              ))}
          </div>

          {/* PAGINATION */}
          <div className="pagination">
            <span>6 rows</span>

            <div>
              Rows per page: <b>10</b>
            </div>

            <div>page 1 of 1</div>
          </div>

          {/* DRAWER */}
          {openDrawer && <Drawer onClose={() => setOpenDrawer(false)} />}
        </div>
      </div>
    </div>
  );
};

export default Home;
