import { useTheme } from '../hooks/useTheme';
import { useTranslation } from "react-i18next";
import LanguageSwitcher from './LanguageSwitcher ';


const Header = () => {
  const { toggleTheme } = useTheme();
  const { t } = useTranslation();
    
  return (
    <nav className="navbar navbar-expand-lg navbar-dark rounded bg-dark mt-1 pt-2 px-3 px-sm-5 text-capitalize">
        <div className="container-fluid p-0">
            <a className="navbar-brand fw-bold" href="#">Ismail Dewidar</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse justify-content-end " id="navbarNavDropdown">
                <ul className="navbar-nav gap-1 gap-md-3 align-items-center d-flex">
                    {/* <li className="nav-item">
                        <a className="nav-link" aria-current="page" href="#about">{t("about")}</a>
                    </li> */}
                    <li className="nav-item">
                        <a className="nav-link" href="#projects">{t("projects")}</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#challenges">{t("challenges")}</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#contact">{t("contact")}</a>
                      </li>
                    <li className="nav-item">
                          <LanguageSwitcher/>
                    </li>
                    <li className="nav-item">
                          <i onClick={toggleTheme} className="bi bi-moon-fill btn btn-dark"></i>
                    </li>


                </ul>
            </div>
        </div>
    </nav>
  )
}

export default Header