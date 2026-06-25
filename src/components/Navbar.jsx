import './Navbar.css'

export default function Navbar() {
  return (
    <>
      <nav className="sidebar">
        <svg className="logo" width="32" height="32">
          <use href="/app-icons.svg#logo" />
        </svg>
        <div className="sidebar-links">
          <button type="button" className="nav-btn">
            <svg width="20" height="20">
              <use href="/app-icons.svg#home" />
            </svg>
          </button>
          <button type="button" className="nav-btn">
            <svg width="20" height="20">
              <use href="/app-icons.svg#movies" />
            </svg>
          </button>
          <button type="button" className="nav-btn active">
            <svg width="20" height="20">
              <use href="/app-icons.svg#tv" />
            </svg>
          </button>
          <button type="button" className="nav-btn">
            <svg width="20" height="20">
              <use href="/app-icons.svg#bookmark" />
            </svg>
          </button>
        </div>
        <img className="avatar" src="https://i.pravatar.cc/40?img=11" alt="" />
      </nav>

      <nav className="topnav">
        <svg className="logo" width="32" height="32">
          <use href="/app-icons.svg#logo" />
        </svg>
        <div className="topnav-links">
          <button type="button" className="nav-btn">
            <svg width="20" height="20">
              <use href="/app-icons.svg#home" />
            </svg>
          </button>
          <button type="button" className="nav-btn">
            <svg width="20" height="20">
              <use href="/app-icons.svg#movies" />
            </svg>
          </button>
          <button type="button" className="nav-btn active">
            <svg width="20" height="20">
              <use href="/app-icons.svg#tv" />
            </svg>
          </button>
          <button type="button" className="nav-btn">
            <svg width="20" height="20">
              <use href="/app-icons.svg#bookmark" />
            </svg>
          </button>
        </div>
        <img className="avatar" src="https://i.pravatar.cc/40?img=11" alt="" />
      </nav>
    </>
  )
}
